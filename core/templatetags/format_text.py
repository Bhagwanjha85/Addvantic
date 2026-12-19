import re
from django import template
from django.utils.html import escape
from django.utils.safestring import mark_safe

register = template.Library()


@register.filter(name="simple_format")
def simple_format(value):
    """Safely render basic formatting (**bold**, *italic*, __underline__, ## heading, - list, [text](url))."""
    if not value:
        return ""

    # Escape raw HTML first to prevent XSS
    raw_lines = str(value).splitlines()
    out = []
    in_list = False

    def _inline(text):
        t = escape(text)
        # Links: [label](https://...)
        t = re.sub(
            r"\[([^\]]+)\]\((https?://[^\s)]+)\)",
            r'<a href="\2" target="_blank" rel="noopener noreferrer" class="fmt-link">\1</a>',
            t,
        )
        # Bold: **text**
        t = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", t)
        # Underline: __text__
        t = re.sub(r"__([^_]+)__", r"<u>\1</u>", t)
        # Italic: *text*
        t = re.sub(r"\*([^*]+)\*", r"<em>\1</em>", t)
        return t

    for line in raw_lines:
        stripped = line.strip()
        if not stripped:
            if in_list:
                out.append("</ul>")
                in_list = False
            continue

        if stripped.startswith("## "):
            if in_list:
                out.append("</ul>")
                in_list = False
            out.append(f'<h4 class="fmt-heading">{_inline(stripped[3:])}</h4>')
        elif stripped.startswith("- ") or stripped.startswith("* "):
            if not in_list:
                out.append('<ul class="clean-list fmt-list">')
                in_list = True
            out.append(f"<li>{_inline(stripped[2:])}</li>")
        else:
            if in_list:
                out.append("</ul>")
                in_list = False
            out.append(f"<p>{_inline(stripped)}</p>")

    if in_list:
        out.append("</ul>")

    return mark_safe("\n".join(out))
