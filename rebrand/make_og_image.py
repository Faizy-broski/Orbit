"""Generate the 1200x630 link-preview image shown when an Orbit link is shared."""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

from make_assets import INDIGO, INK, SS, mark

FONTS = Path(r"C:\Windows\Fonts")
ASSETS = Path(__file__).resolve().parent / "assets/apps/web"
OUTPUTS = [ASSETS / "app/assets/og-image.png", ASSETS / "public/og-image.png"]
WIDTH, HEIGHT = 1200, 630
MUTED = (96, 100, 120, 255)
CARD_BORDER = (226, 228, 236, 255)
CARD_LINE = (234, 236, 242, 255)
COLUMNS = [("Todo", (96, 100, 108, 255)), ("In Progress", (245, 158, 11, 255)), ("Done", (70, 167, 88, 255))]


def font(name, size):
    return ImageFont.truetype(str(FONTS / name), size * SS)


def board(draw, left, top):
    """A small kanban sketch on the right, echoing what Orbit is for."""
    column_width, gap = 150 * SS, 18 * SS
    for index, (title, color) in enumerate(COLUMNS):
        x = left + index * (column_width + gap)
        draw.ellipse([x, top + 4 * SS, x + 14 * SS, top + 18 * SS], outline=color, width=3 * SS)
        draw.text((x + 22 * SS, top + 11 * SS), title, font=font("seguisb.ttf", 17), fill=INK, anchor="lm")
        for card in range(3 - index):
            y = top + 40 * SS + card * 104 * SS
            draw.rounded_rectangle([x, y, x + column_width, y + 88 * SS], radius=10 * SS, fill=(255, 255, 255, 255),
                                   outline=CARD_BORDER, width=2 * SS)
            draw.rounded_rectangle([x + 14 * SS, y + 16 * SS, x + 120 * SS, y + 26 * SS], radius=5 * SS, fill=CARD_LINE)
            draw.rounded_rectangle([x + 14 * SS, y + 36 * SS, x + 90 * SS, y + 46 * SS], radius=5 * SS, fill=CARD_LINE)
            draw.ellipse([x + 14 * SS, y + 60 * SS, x + 28 * SS, y + 74 * SS], outline=color, width=3 * SS)


def main():
    image = Image.new("RGBA", (WIDTH * SS, HEIGHT * SS), (247, 247, 251, 255))
    draw = ImageDraw.Draw(image)
    draw.rectangle([0, 0, 14 * SS, HEIGHT * SS], fill=INDIGO)

    logo = mark(96, INDIGO).resize((96 * SS, 96 * SS), Image.LANCZOS)
    image.alpha_composite(logo, (80 * SS, 120 * SS))
    draw.text((196 * SS, 168 * SS), "Orbit", font=font("seguisb.ttf", 76), fill=INK, anchor="lm")
    draw.text((82 * SS, 300 * SS), "Plan, track and ship", font=font("seguisb.ttf", 46), fill=INK, anchor="ls")
    draw.text((82 * SS, 360 * SS), "work together.", font=font("seguisb.ttf", 46), fill=INK, anchor="ls")
    draw.text((84 * SS, 430 * SS), "Projects, boards and sprints for your team.",
              font=font("segoeui.ttf", 24), fill=MUTED, anchor="ls")
    draw.text((84 * SS, 540 * SS), "orbit.thesocialnexus.co.uk", font=font("seguisb.ttf", 22), fill=INDIGO, anchor="ls")

    board(draw, 640 * SS, 150 * SS)
    final = image.resize((WIDTH, HEIGHT), Image.LANCZOS).convert("RGB")
    for path in OUTPUTS:
        path.parent.mkdir(parents=True, exist_ok=True)
        final.save(path, optimize=True)
        print(path)


if __name__ == "__main__":
    main()
