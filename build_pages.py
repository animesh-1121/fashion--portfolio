import os
import re

raw_dir = r"d:\nishita portfolio\raw_screens"
pages_dir = r"d:\nishita portfolio\src\pages"
os.makedirs(pages_dir, exist_ok=True)

def clean_to_jsx(html, page_name=""):
    # Extract inside main
    m = re.search(r'<main[^>]*>(.*?)</main>', html, re.DOTALL)
    content = m.group(1) if m else html

    # If Home, replace the shader markup or comments with SilkShaderCanvas
    if page_name == "Home":
        content = re.sub(
            r'<!--\s*STITCH_SHADER_START.*?STITCH_SHADER_END:ANIMATION_21\s*-->',
            '<SilkShaderCanvas className="absolute inset-0 w-full h-full pointer-events-none" opacity={0.6} />',
            content,
            flags=re.DOTALL
        )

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

    # SVG fixes
    svg_replacements = {
        'viewbox="': 'viewBox="',
        '<radialgradient': '<radialGradient',
        '</radialgradient>': '</radialGradient>',
        '<lineargradient': '<linearGradient',
        '</lineargradient>': '</linearGradient>',
        'gradientunits="': 'gradientUnits="',
        'gradienttransform="': 'gradientTransform="',
        'patternunits="': 'patternUnits="',
        'patterncontentunits="': 'patternContentUnits="',
        'preserveaspectratio="': 'preserveAspectRatio="',
        'stop-color="': 'stopColor="',
        'stop-opacity="': 'stopOpacity="',
        'stroke-width="': 'strokeWidth="',
        'stroke-linecap="': 'strokeLinecap="',
        'stroke-linejoin="': 'strokeLinejoin="',
        'fill-rule="': 'fillRule="',
        'clip-rule="': 'clipRule="',
    }
    for old, new in svg_replacements.items():
        content = content.replace(old, new)

    # Convert style attribute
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

    # Form attributes fixes
    content = re.sub(
        r'onsubmit="[^"]*"',
        'onSubmit={(e) => { e.preventDefault(); alert("Thank you for your inquiry. Nishita’s atelier will respond within 48 hours."); }}',
        content
    )
    content = re.sub(r'\brequired=""', 'required', content)
    content = re.sub(r'\brequired="required"', 'required', content)
    content = re.sub(r'\bdisabled=""', 'disabled', content)
    content = re.sub(r'\bselected=""', '', content)
    content = re.sub(r'\brows="(\d+)"', r'rows={\1}', content)
    content = re.sub(r'\bcols="(\d+)"', r'cols={\1}', content)
    content = content.replace('autocomplete="', 'autoComplete="')
    content = content.replace('tabindex="', 'tabIndex="')
    content = content.replace('crossorigin="', 'crossOrigin="')
    content = content.replace('autoplay', 'autoPlay')

    # Convert <a> tags to <Link> intelligently
    def a_repl(match):
        attrs = match.group(1)
        inner = match.group(2)
        lower_inner = inner.lower()
        to = "/work"
        if "lookbook" in lower_inner or "collection" in lower_inner or "archive" in lower_inner:
            to = "/collections"
        elif "contact" in lower_inner or "inquir" in lower_inner or "commission" in lower_inner:
            to = "/contact"
        elif "case study" in lower_inner or "lapel" in lower_inner:
            to = "/case-study"
        elif "process" in lower_inner or "methodology" in lower_inner:
            to = "/process"
        elif "about" in lower_inner or "biography" in lower_inner or "atelier ethos" in lower_inner:
            to = "/about"
        elif "explore" in lower_inner or "work" in lower_inner:
            to = "/work"

        # replace href="..." with to="..."
        if 'href=' in attrs:
            attrs = re.sub(r'href="[^"]*"', f'to="{to}"', attrs)
        else:
            attrs += f' to="{to}"'
        return f'<Link{attrs}>{inner}</Link>'

    content = re.sub(r'<a\b([^>]*?)>(.*?)</a>', a_repl, content, flags=re.DOTALL)

    # Self-closing void tags
    for tag in ['img', 'input', 'hr', 'br']:
        content = re.sub(r'(<' + tag + r'[^>]*?)(?<!/)>', r'\1 />', content)

    return content.strip()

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
        comp_name = tsx_name.replace('.tsx', '')
        jsx_content = clean_to_jsx(raw_html, comp_name)
        dest_path = os.path.join(pages_dir, tsx_name)

        header_code = """import React, { useState } from 'react';
import { Link } from 'react-router-dom';
"""
        if comp_name == "Home":
            header_code += "import { SilkShaderCanvas } from '../components/SilkShaderCanvas';\n"

        file_code = f"""{header_code}
export const {comp_name}: React.FC = () => {{
  const [activeFilter, setActiveFilter] = useState('all');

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
        print(f"Missing: {raw_path}")
