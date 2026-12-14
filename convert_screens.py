import os
import re

raw_dir = r"d:\nishita portfolio\raw_screens"
pages_dir = r"d:\nishita portfolio\src\pages"
os.makedirs(pages_dir, exist_ok=True)

def clean_to_jsx(html):
    # Extract inside main
    m = re.search(r'<main[^>]*>(.*?)</main>', html, re.DOTALL)
    content = m.group(1) if m else html

    # Remove nested header / footer / script
    content = re.sub(r'<header[^>]*>.*?</header>', '', content, flags=re.DOTALL)
    content = re.sub(r'<footer[^>]*>.*?</footer>', '', content, flags=re.DOTALL)
    content = re.sub(r'<script[^>]*>.*?</script>', '', content, flags=re.DOTALL)

    # Convert comments
    content = re.sub(r'<!--(.*?)-->', r'{/* \1 */}', content, flags=re.DOTALL)

    # Convert classes
    content = re.sub(r'\bclass="([^"]*)"', r'className="\1"', content)

    # Convert for to htmlFor
    content = re.sub(r'\bfor="([^"]*)"', r'htmlFor="\1"', content)

    # Convert inline style="display:block;width:100%" to style={{ display: "block", width: "100%" }}
    def style_repl(match):
        st = match.group(1)
        rules = [r.strip() for r in st.split(';') if r.strip()]
        obj_props = []
        for r in rules:
            if ':' in r:
                k, v = r.split(':', 1)
                k = k.strip()
                v = v.strip().replace('"', '\\"')
                k_camel = re.sub(r'-([a-z])', lambda x: x.group(1).upper(), k)
                obj_props.append(f'{k_camel}: "{v}"')
        return 'style={{ ' + ', '.join(obj_props) + ' }}'
    content = re.sub(r'style="([^"]*)"', style_repl, content)

    # Self-closing void tags
    for tag in ['img', 'input', 'hr', 'br']:
        content = re.sub(r'(<' + tag + r'[^>]*?)(?<!/)>', r'\1 />', content)

    # Fix common html attributes to React camelCase
    content = content.replace('tabindex="', 'tabIndex="')
    content = content.replace('autoplay', 'autoPlay')
    content = content.replace('crossorigin="', 'crossOrigin="')
    content = content.replace('clip-rule="', 'clipRule="')
    content = content.replace('fill-rule="', 'fillRule="')
    content = content.replace('stroke-width="', 'strokeWidth="')
    content = content.replace('stroke-linecap="', 'strokeLinecap="')
    content = content.replace('stroke-linejoin="', 'strokeLinejoin="')

    return content.strip()

# Let's read and process each screen
screens = {
    'collections.html': 'Collections.tsx',
    'work.html': 'Work.tsx',
    'case_study.html': 'CaseStudy.tsx',
    'process.html': 'Process.tsx',
    'about.html': 'About.tsx',
    'contact.html': 'Contact.tsx',
    'home_design.html': 'Home.tsx'
}

for raw_name, tsx_name in screens.items():
    raw_path = os.path.join(raw_dir, raw_name)
    if os.path.exists(raw_path):
        with open(raw_path, 'r', encoding='utf-8') as f:
            raw_html = f.read()
        jsx_content = clean_to_jsx(raw_html)
        dest_path = os.path.join(pages_dir, tsx_name)
        comp_name = tsx_name.replace('.tsx', '')
        
        # Replace href="#" with Link or button
        jsx_content = re.sub(r'href="#"', 'href="#/"', jsx_content)

        header_code = """import React, { useState } from 'react';
import { Link } from 'react-router-dom';
"""
        if comp_name == "Home":
            header_code += "import { SilkShaderCanvas } from '../components/SilkShaderCanvas';\n"

        file_code = f"""{header_code}
export const {comp_name}: React.FC = () => {{
  return (
    <div className="w-full min-h-screen pt-20">
      {jsx_content}
    </div>
  );
}};
"""
        with open(dest_path, 'w', encoding='utf-8') as out:
            out.write(file_code)
        print(f"Generated {tsx_name} ({len(file_code)} bytes)")
    else:
        print(f"File not found: {raw_path}")
