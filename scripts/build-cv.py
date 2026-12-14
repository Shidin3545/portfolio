"""Generate the public PDF from the same approved records as the website."""
import json
import subprocess
from io import BytesIO
from pathlib import Path
from xml.sax.saxutils import escape, quoteattr

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parents[1]
source = """
import { profile, contact, experience, skills, projects } from './lib/portfolio.ts'
console.log(JSON.stringify({ profile, contact, experience, skills, projects }))
"""
data = json.loads(subprocess.check_output(
    ['node', '--experimental-strip-types', '--input-type=module', '-e', source],
    cwd=ROOT, text=True
))
profile = data['profile']
width, height = A4
margin = 39
usable = width - margin * 2
ink = colors.HexColor('#153B78')
body_ink = colors.HexColor('#243448')
rule = colors.HexColor('#A9BCD6')
pdf_bytes = BytesIO()
canvas = Canvas(pdf_bytes, pagesize=A4)
canvas.setTitle('Shidin Shyju | Professional CV')
canvas.setAuthor(profile['name'])
y = height - margin


def paragraph(markup, size=10.2, leading=13.5, after=4, bold=False, color=body_ink, indent=0):
    global y
    style = ParagraphStyle('cv', fontName='Helvetica-Bold' if bold else 'Helvetica',
                           fontSize=size, leading=leading, textColor=color, alignment=TA_LEFT)
    obj = Paragraph(markup, style)
    _, required = obj.wrap(usable - indent, height)
    y -= required
    if y < 46:
        raise ValueError(f'CV content overlaps the footer on page {canvas.getPageNumber()}: {markup[:75]}')
    obj.drawOn(canvas, margin + indent, y)
    y -= after


def section(title):
    global y
    y -= 5
    canvas.setStrokeColor(rule)
    canvas.line(margin, y, width - margin, y)
    y -= 6
    paragraph(escape(title), 14, 17, 6, True, ink)


def footer():
    global y
    canvas.setStrokeColor(rule)
    canvas.line(margin, 33, width - margin, 33)
    canvas.setFillColor(ink)
    canvas.setFont('Helvetica', 8.5)
    canvas.drawString(margin, 21, 'Shidin Shyju  |  Professional CV')
    canvas.drawRightString(width - margin, 21, str(canvas.getPageNumber()))
    canvas.showPage()
    y = height - margin


def project_entry(item):
    metadata = '  |  '.join(filter(None, (item.get('year'), ', '.join(item['technologies']))))
    paragraph(escape(item['title']), 12, 15, 2, True, ink)
    paragraph(escape(metadata), 9.4, 12, 3, color=ink)
    paragraph(escape(item['overview'] + ' ' + item['approach']), after=10)


contact = data['contact']
paragraph(escape(profile['name']), 27, 31, 3, True, ink)
paragraph(' | '.join(map(escape, profile['roles'])), 11.4, 15, 4, True)
email = contact['email']
paragraph(escape(profile['location']) + '  |  <link href=' + quoteattr('mailto:' + email) + '>' + escape(email) + '</link>', after=1)
if contact['linkedin']:
    paragraph('<link href=' + quoteattr(contact['linkedin']) + '>' + escape(contact['linkedin'].replace('https://www.', '')) + '</link>', color=ink)
section('Professional profile')
paragraph(escape(profile['summary']))
section('Experience')
for role in data['experience']:
    paragraph(escape(role['title'] + ' | ' + role['company']), 12, 15, 1, True, ink)
    paragraph(escape(role['dates']), 9.6, 12, 5, color=ink)
    for note in role['notes']:
        paragraph('&#8226;  ' + escape(note), after=3, indent=4)
    y -= 5
footer()

section('Technical skills')
for skill in data['skills']:
    paragraph(escape(skill['name']), 11.7, 14, 2, True, ink)
    paragraph(escape(', '.join(skill['items'])), after=6)
paragraph('Applied computer vision experience includes plate recognition and OCR. JavaScript, OWL and retrieval-augmented generation are foundational areas.')
section('Education')
paragraph(escape(profile['degree'] + ' | ' + profile['university']), 11.5, 14.5, 1, True)
paragraph(escape(profile['degreeDates'] + '. Coursework included ' + profile['coursework'][0].lower() + profile['coursework'][1:]))
paragraph(escape(profile['priorEducation']))
section('Certification and related training')
paragraph(escape(profile['certification']), 11.7, 15, 1, True)
paragraph(escape(profile['academy'] + ' | ' + profile['trainingDates']), color=ink)
for note in profile['trainingNotes']:
    paragraph(escape(note))
paragraph(escape(profile['additionalTraining']))
footer()

erp = [p for p in data['projects'] if 'ERP Development' in p['categories']]
section('Projects | ERP development and integrations')
for item in erp:
    project_entry(item)
footer()

section('Projects | Data science and computer vision')
for item in data['projects']:
    if item not in erp and 'Data Science & AI' in item['categories']:
        project_entry(item)
section('Projects | Web applications')
for item in data['projects']:
    if item not in erp and 'Web Applications' in item['categories']:
        project_entry(item)
section('Client work and languages')
paragraph(escape(', '.join(profile['professionalSkills'])) + '.')
paragraph(escape('Languages: ' + ', '.join(profile['languages'])) + '.')
footer()

canvas.save()
destination = ROOT / 'public/shidin-shyju-cv.pdf'
destination.write_bytes(pdf_bytes.getvalue())
print(f'Generated {destination.name} with {len(data["projects"])} projects.')
