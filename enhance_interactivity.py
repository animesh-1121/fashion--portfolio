import re

# 1. Enhance Contact.tsx
with open(r'd:\nishita portfolio\src\pages\Contact.tsx', 'r', encoding='utf-8') as f:
    contact_code = f.read()

# Add interactive form state and toast to Contact.tsx
contact_form_state = """export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    scope: '3d-garment',
    timeline: '',
    budget: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };
"""
if "const [submitted, setSubmitted]" not in contact_code:
    contact_code = re.sub(r'export const Contact: React\.FC = \(\) => \{.*?(?=return)', contact_form_state, contact_code, flags=re.DOTALL)

    # Add onSubmit to form
    contact_code = re.sub(
        r'<form([^>]*?)onSubmit=\{[^}]*\}',
        r'<form\1onSubmit={handleSubmit}',
        contact_code
    )

    # Add submitted alert banner if submitted
    submitted_banner = """
    {submitted && (
      <div className="mb-8 p-6 bg-[#9AA88F]/20 border border-[#9AA88F] text-primary flex items-start justify-between animate-fadeIn">
        <div>
          <h4 className="font-serif text-lg font-medium">Inquiry Received</h4>
          <p className="font-body-sm text-sm text-secondary mt-1">
            Thank you for writing. Nishita's atelier will review your project parameters and respond within 48 hours.
          </p>
        </div>
        <button type="button" onClick={() => setSubmitted(false)} className="text-secondary hover:text-primary text-xs uppercase tracking-widest cursor-pointer">Dismiss</button>
      </div>
    )}
    """
    contact_code = contact_code.replace('<form', submitted_banner + '<form')

    with open(r'd:\nishita portfolio\src\pages\Contact.tsx', 'w', encoding='utf-8') as f:
        f.write(contact_code)
    print("Contact.tsx enhanced")

# 2. Enhance Work.tsx
with open(r'd:\nishita portfolio\src\pages\Work.tsx', 'r', encoding='utf-8') as f:
    work_code = f.read()

# Replace filter buttons with dynamic state
filter_buttons = """
<div className="mt-space-lg pt-space-md border-t border-primary/10 flex flex-wrap items-center gap-3">
  <span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary tracking-widest mr-2">Discipline:</span>
  {[
    { id: 'all', label: 'All (06)' },
    { id: 'digital-design', label: 'Digital Design' },
    { id: '3d-garments', label: '3D Garments' },
    { id: 'pattern-making', label: 'Pattern Making' },
    { id: 'fabric-dev', label: 'Fabric Development' },
  ].map((filter) => (
    <button
      key={filter.id}
      type="button"
      onClick={() => setActiveFilter(filter.id)}
      className={`px-5 py-2 text-label-eyebrow uppercase tracking-widest font-label-eyebrow rounded-none transition-all duration-300 cursor-pointer ${
        activeFilter === filter.id
          ? 'bg-primary text-on-primary shadow-sm'
          : 'bg-surface-container-low text-secondary hover:text-primary hover:bg-[#9AA88F]/20'
      }`}
    >
      {filter.label}
    </button>
  ))}
</div>
"""
work_code = re.sub(
    r'<!--\s*Filter Bar \(Interactive via JS\)\s*-->.*?</div>\s*</section>',
    filter_buttons + '</section>',
    work_code,
    flags=re.DOTALL
)

# For articles in Work.tsx, apply filter condition
def article_repl(match):
    attrs = match.group(1)
    cat_match = re.search(r'data-category="([^"]+)"', attrs)
    base_cls = "project-card group flex flex-col bg-surface-container transition-all duration-500 hover:shadow-lg hover:-translate-y-1"
    if cat_match:
        cat = cat_match.group(1)
        return '<article className={"' + base_cls + ' " + (activeFilter !== "all" && activeFilter !== "' + cat + '" ? "hidden" : "")}' + attrs + '>'
    return match.group(0)

work_code = re.sub(r'<article\s+className="project-card[^"]*"(.*?)>', article_repl, work_code)

with open(r'd:\nishita portfolio\src\pages\Work.tsx', 'w', encoding='utf-8') as f:
    f.write(work_code)

print("Work.tsx enhanced with dynamic filtering")
