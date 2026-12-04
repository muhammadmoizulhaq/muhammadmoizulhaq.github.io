#!/usr/bin/env python3
"""Generate Muhammad Moiz ul haq's Europass-inspired CV PDF.

Output: public/resume/Muhammad-Moiz-Resume.pdf
"""
import os
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import cm
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak,
)
from reportlab.lib.styles import ParagraphStyle

# ── Fonts ────────────────────────────────────────────────────────────────────
FONT_DIR = "/usr/share/fonts/truetype/dejavu"
if not os.path.isdir(FONT_DIR):
    FONT_DIR = "/usr/share/fonts/truetype/freefont"

pdfmetrics.registerFont(TTFont("CVSans", f"{FONT_DIR}/DejaVuSans.ttf" if os.path.exists(f"{FONT_DIR}/DejaVuSans.ttf") else f"{FONT_DIR}/FreeSans.ttf"))
pdfmetrics.registerFont(TTFont("CVSans-Bold", f"{FONT_DIR}/DejaVuSans-Bold.ttf" if os.path.exists(f"{FONT_DIR}/DejaVuSans-Bold.ttf") else f"{FONT_DIR}/FreeSansBold.ttf"))

# ── Europass-inspired palette ────────────────────────────────────────────────
NAVY = colors.HexColor("#17255f")
BLUE = colors.HexColor("#284baa")
TEXT = colors.HexColor("#20243a")
MUTED = colors.HexColor("#667085")
PALE = colors.HexColor("#e9eef8")
CYAN = colors.HexColor("#80bde2")
LINE = colors.HexColor("#9dccec")
WHITE = colors.white

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
                   "public", "resume", "Muhammad-Moiz-Resume.pdf")
os.makedirs(os.path.dirname(OUT), exist_ok=True)

styles = {
    "name": ParagraphStyle("Name", fontName="CVSans-Bold", fontSize=29,
                           leading=31, textColor=WHITE, spaceAfter=3),
    "title": ParagraphStyle("Title", fontName="CVSans", fontSize=13,
                            leading=16, textColor=WHITE),
    "contact": ParagraphStyle("Contact", fontName="CVSans", fontSize=9,
                              leading=13.5, textColor=WHITE),
    "contact_label": ParagraphStyle("ContactLabel", fontName="CVSans-Bold",
                                    fontSize=9, leading=13.5, textColor=WHITE),
    "section": ParagraphStyle("Section", fontName="CVSans", fontSize=11,
                              leading=14, textColor=TEXT),
    "heading": ParagraphStyle("Heading", fontName="CVSans-Bold", fontSize=10,
                              leading=13, textColor=TEXT),
    "body": ParagraphStyle("Body", fontName="CVSans", fontSize=9,
                            leading=13, textColor=TEXT),
    "small": ParagraphStyle("Small", fontName="CVSans", fontSize=8.5,
                            leading=12, textColor=TEXT),
}


def bullet(text):
    return Paragraph(f'<font color="#80bde2">●</font>&nbsp;&nbsp;{text}', styles["body"])


def header(canvas, doc):
    canvas.saveState()
    w, h = A4
    canvas.setFillColor(NAVY)
    canvas.rect(0, h - 5.3 * cm, w, 5.3 * cm, fill=1, stroke=0)
    canvas.setFillColor(CYAN)
    canvas.rect(0, h - 5.3 * cm, w, 0.18 * cm, fill=1, stroke=0)

    name = [Paragraph("MUHAMMAD MOIZ", styles["name"]),
            Paragraph("UL HAQ", styles["name"]),
            Spacer(1, 2),
            Paragraph("Gameplay &amp; Systems Engineer", styles["title"])]
    name_table = Table([[name]], colWidths=[11.1 * cm])
    name_table.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0),
                                    ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                                    ("TOPPADDING", (0, 0), (-1, -1), 0),
                                    ("BOTTOMPADDING", (0, 0), (-1, -1), 0)]))
    name_table.wrapOn(canvas, w, h)
    name_table.drawOn(canvas, 1.55 * cm, h - 4.55 * cm)

    contact_lines = [
        "123 Placeholder Street, Abu Dhabi, UAE",
        "moizulhaq914@gmail.com",
        "+971 55 719 1072",
        "Nationality: Pakistani",
        "Remote Worldwide",
    ]
    contact = []
    for i, line in enumerate(contact_lines):
        contact.append(Paragraph(line, styles["contact_label"] if i in (2, 3) else styles["contact"]))
        if i < len(contact_lines) - 1:
            contact.append(Spacer(1, 1))
    contact_table = Table([[contact]], colWidths=[5.6 * cm])
    contact_table.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0),
                                       ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                                       ("TOPPADDING", (0, 0), (-1, -1), 0),
                                       ("BOTTOMPADDING", (0, 0), (-1, -1), 0)]))
    contact_table.wrapOn(canvas, w, h)
    contact_table.drawOn(canvas, 14.15 * cm, h - 4.45 * cm)
    canvas.restoreState()


doc = SimpleDocTemplate(
    OUT, pagesize=A4,
    leftMargin=1.55 * cm, rightMargin=1.55 * cm,
    topMargin=6.0 * cm, bottomMargin=1.2 * cm,
    title="Muhammad Moiz ul haq — Curriculum Vitae",
    author="Muhammad Moiz ul haq",
    subject="Gameplay Engineer / Unreal Engine Developer CV",
)

story = []


def section(title, content):
    left = Table([[Paragraph(title, styles["section"])]], colWidths=[3.3 * cm])
    left.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0),
                              ("RIGHTPADDING", (0, 0), (-1, -1), 12),
                              ("TOPPADDING", (0, 0), (-1, -1), 0),
                              ("BOTTOMPADDING", (0, 0), (-1, -1), 0)]))
    right = Table([[content]], colWidths=[13.7 * cm])
    right.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0),
                               ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                               ("TOPPADDING", (0, 0), (-1, -1), 0),
                               ("BOTTOMPADDING", (0, 0), (-1, -1), 0)]))
    row = Table([[left, right]], colWidths=[3.65 * cm, 13.45 * cm],
                hAlign="LEFT", repeatRows=0)
    row.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"),
                             ("LINEBELOW", (0, 0), (-1, -1), 0.7, LINE),
                             ("LEFTPADDING", (0, 0), (-1, -1), 0),
                             ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                             ("TOPPADDING", (0, 0), (-1, -1), 7),
                             ("BOTTOMPADDING", (0, 0), (-1, -1), 7)]))
    story.append(row)

# Objective
objective = [
    Paragraph("Greetings! I’m Muhammad Moiz ul haq, a gameplay engineer focused on building performance-critical systems, multiplayer experiences, and immersive products.", styles["body"]),
    Spacer(1, 7),
    Paragraph("With 5+ years of Unreal Engine and C++ experience, I design scalable gameplay architecture, optimize networked experiences, and mentor teams while delivering stable, engaging products across gaming, simulation, and virtual-reality environments.", styles["body"]),
]
section("Objective:", objective)

# Education
education = [
    Paragraph("2019 – 2020: Unreal Engine &amp; C++ Professional Training", styles["heading"]),
    Paragraph("Services Hospital, Lahore, Pakistan", styles["small"]),
    Spacer(1, 5),
]
section("Education:", education)

# Skills
skills = [
    bullet("<b>Languages:</b> C / C++ (expert), Python"),
    bullet("<b>Engine:</b> Unreal Engine 5, Blueprints, Gameplay Framework"),
    bullet("<b>Specialisms:</b> Multiplayer networking, performance profiling, memory optimisation"),
    bullet("<b>Practices:</b> System architecture, REST API integration, mentoring, cross-functional collaboration"),
]
section("Skills:", skills)

# Digital skills
section("Digital<br/>Skills:", [
    bullet("Unreal Engine, C++, Python, Git"),
    bullet("Multiplayer replication, profiling, optimisation"),
    bullet("Visual Studio, Rider, Perforce, REST APIs"),
])

# Additional skills
section("Additional<br/>Skills:", [
    bullet("Gaming and immersive technology"),
    bullet("Technical research and R&amp;D"),
    bullet("Team mentoring and code review"),
])

# Experience
experience = [
    Paragraph("December 2025 – Present: Unreal Engine Developer, MyWhoosh, Abu Dhabi, UAE", styles["heading"]),
    bullet("Implemented features that improve user experience and product quality on a virtual-cycling platform."),
    bullet("Designed scalable gameplay systems aligned with production requirements."),
    bullet("Conducted R&amp;D to improve performance, stability, and development workflows."),
    Spacer(1, 7),
    Paragraph("July 2024 – October 2025: Senior Unreal Engine Developer (C++), Devsinc, Lahore, Pakistan", styles["heading"]),
    bullet("Implemented multiplayer networking solutions that reduced synchronization delays by 10%."),
    bullet("Mentored junior developers in Unreal Engine and C++ best practices."),
    bullet("Used performance profiling and memory optimisation to reduce memory usage by 5%."),
    Spacer(1, 7),
    Paragraph("December 2023 – March 2024: Unreal Engine Developer (C++), iBLOXX Studios DMCC, Dubai, UAE", styles["heading"]),
    bullet("Developed gameplay systems and multiplayer networking, achieving a 20% session-latency reduction."),
    bullet("Designed C++ interfaces for haptic feedback and improved code modularity."),
    Spacer(1, 7),
    Paragraph("June 2021 – December 2023: Unreal Engine Developer (C++), BIG IMMERSIVE, Lahore, Pakistan", styles["heading"]),
    bullet("Developed core mechanics and refactored C++ code to improve memory management."),
    bullet("Reduced frame-rate drops by 15% through targeted performance optimisations."),
]
section("Work<br/>Experience:", experience)

# Projects on the next page keep the CV from becoming cramped.
story.append(PageBreak())
projects = [
    Paragraph("MyWhoosh — Virtual Cycling Platform", styles["heading"]),
    bullet("Indoor racing, training, and events built with Unreal Engine."),
    Spacer(1, 7),
    Paragraph("Maelstrom — Online Multiplayer Naval Combat", styles["heading"]),
    bullet("Grim-fantasy naval combat with free-for-all and team matches."),
    Spacer(1, 7),
    Paragraph("StrayShot — Battle Royale Shooter", styles["heading"]),
    bullet("Third-person battle royale designed for solo and squad play."),
    Spacer(1, 7),
    Paragraph("OZ — Sports Simulation", styles["heading"]),
    bullet("Contributed C++ gameplay features that improved real-time responsiveness by 25%."),
]
section("Selected<br/>Projects:", projects)

story.append(Spacer(1, 12))
story.append(Paragraph("This CV is intentionally clean and ATS-readable, with a Europass-inspired two-column structure.", styles["small"]))

doc.build(story, onFirstPage=header, onLaterPages=header)
print(f"OK -> {OUT}  ({os.path.getsize(OUT) / 1024:.1f} KB)")
