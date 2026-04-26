"""
FairQuote — Hackathon Pitch Animations
Orion Build Challenge 2026

Render all scenes:
  manim -qh --fps 30 video/scenes.py

Render individual scene:
  manim -qh --fps 30 video/scenes.py Scene01_OpeningStats
"""

from manim import *
import numpy as np


# ─── Color palette ──────────────────────────────────────────────────
BG        = "#050507"
WHITE     = "#EDEDED"
DIM       = "#666666"
EMERALD   = "#34D399"
RED       = "#F87171"
VIOLET    = "#8B5CF6"
BLUE_ACC  = "#3B82F6"


# ═══════════════════════════════════════════════════════════════════
# SCENE 1: Opening Stats — $70B, climbing invoice numbers
# "Seventy billion dollars... lost to auto repair overcharges"
# ═══════════════════════════════════════════════════════════════════
class Scene01_OpeningStats(Scene):
    def construct(self):
        self.camera.background_color = BG

        # Counter animating from 0 to 70
        counter = DecimalNumber(
            0, num_decimal_places=0, font_size=120,
            color=RED,
        )
        dollar = Text("$", font_size=80, color=RED, weight=BOLD).next_to(counter, LEFT, buff=0.15)
        billion = Text("B", font_size=80, color=RED, weight=BOLD).next_to(counter, RIGHT, buff=0.15)
        num_group = VGroup(dollar, counter, billion).move_to(ORIGIN + UP * 0.5)

        subtitle = Text(
            "lost to auto repair overcharges",
            font_size=28, color=DIM, weight=LIGHT,
        ).next_to(num_group, DOWN, buff=0.5)

        year = Text("last year alone.", font_size=24, color=DIM).next_to(subtitle, DOWN, buff=0.3)

        # Dollar and billion labels stay, counter animates
        self.play(FadeIn(dollar, shift=LEFT * 0.2), FadeIn(billion, shift=RIGHT * 0.2), run_time=0.4)
        self.add(counter)
        self.play(
            counter.animate.set_value(70),
            rate_func=rate_functions.ease_out_cubic,
            run_time=2.5,
        )
        self.play(FadeIn(subtitle, shift=UP * 0.15), run_time=0.6)
        self.play(FadeIn(year, shift=UP * 0.1), run_time=0.4)
        self.wait(1)

        # Transition: climbing invoice numbers
        self.play(FadeOut(VGroup(num_group, subtitle, year), shift=UP * 0.5), run_time=0.5)

        invoices = []
        amounts = [200, 400, 800]
        for i, amt in enumerate(amounts):
            txt = Text(f"${amt}", font_size=72, color=WHITE if i < 2 else RED, weight=BOLD)
            invoices.append(txt)

        # Stagger slam in
        for i, inv in enumerate(invoices):
            inv.move_to(ORIGIN + UP * (1 - i))
            self.play(
                FadeIn(inv, scale=1.3),
                run_time=0.35,
            )
            self.wait(0.3)

        self.wait(0.8)
        self.play(*[FadeOut(inv, shift=DOWN * 0.5) for inv in invoices], run_time=0.5)
        self.wait(0.3)


# ═══════════════════════════════════════════════════════════════════
# SCENE 2: Information Asymmetry — 30% stat
# "Mechanics weaponize information asymmetry"
# ═══════════════════════════════════════════════════════════════════
class Scene02_Asymmetry(Scene):
    def construct(self):
        self.camera.background_color = BG

        # Title
        title = Text("Information Asymmetry", font_size=42, color=WHITE, weight=BOLD)
        title.to_edge(UP, buff=1.2)
        self.play(FadeIn(title, shift=DOWN * 0.2), run_time=0.5)

        # Two sides
        mechanic_label = Text("Mechanic", font_size=24, color=DIM)
        consumer_label = Text("Consumer", font_size=24, color=DIM)

        mech_bar = RoundedRectangle(
            width=2.5, height=4, corner_radius=0.2,
            fill_color=VIOLET, fill_opacity=0.3, stroke_color=VIOLET, stroke_width=1.5,
        )
        cons_bar = RoundedRectangle(
            width=2.5, height=1.2, corner_radius=0.2,
            fill_color=EMERALD, fill_opacity=0.15, stroke_color=EMERALD, stroke_width=1.5,
        )

        mech_bar.move_to(LEFT * 2.5 + DOWN * 0.3)
        cons_bar.move_to(RIGHT * 2.5 + DOWN * 1.7)
        mechanic_label.next_to(mech_bar, UP, buff=0.3)
        consumer_label.next_to(cons_bar, UP, buff=0.3)

        mech_inner = Text("Technical\nKnowledge", font_size=16, color=WHITE).move_to(mech_bar)
        cons_inner = Text("???", font_size=28, color=WHITE).move_to(cons_bar)

        self.play(
            FadeIn(mech_bar), FadeIn(mechanic_label),
            FadeIn(cons_bar), FadeIn(consumer_label),
            run_time=0.6,
        )
        self.play(FadeIn(mech_inner), FadeIn(cons_inner), run_time=0.4)
        self.wait(1)

        # 30% stat
        stat = Text("30% more", font_size=64, color=RED, weight=BOLD).move_to(ORIGIN + DOWN * 0.2)
        stat_sub = Text(
            "paid by the average consumer",
            font_size=22, color=DIM,
        ).next_to(stat, DOWN, buff=0.3)

        self.play(
            FadeOut(VGroup(mech_bar, cons_bar, mechanic_label, consumer_label, mech_inner, cons_inner)),
            run_time=0.4,
        )
        self.play(FadeIn(stat, scale=1.2), run_time=0.5)
        self.play(FadeIn(stat_sub, shift=UP * 0.1), run_time=0.4)
        self.wait(1.5)
        self.play(FadeOut(VGroup(title, stat, stat_sub)), run_time=0.5)


# ═══════════════════════════════════════════════════════════════════
# SCENE 3: The Question — "Who audits the mechanic?"
# ═══════════════════════════════════════════════════════════════════
class Scene03_TheQuestion(Scene):
    def construct(self):
        self.camera.background_color = BG

        q = Text(
            "Who audits\nthe mechanic?",
            font_size=56, color=WHITE, weight=BOLD,
            line_spacing=1.3,
        )
        q.move_to(ORIGIN)

        self.wait(0.5)
        self.play(FadeIn(q, scale=0.9), run_time=0.8)
        self.wait(2)
        self.play(FadeOut(q, scale=1.05), run_time=0.6)
        self.wait(0.3)


# ═══════════════════════════════════════════════════════════════════
# SCENE 4: The Failure — "It failed" / hallucination
# ═══════════════════════════════════════════════════════════════════
class Scene04_Failure(Scene):
    def construct(self):
        self.camera.background_color = BG

        # "Basic wrapper" approach
        wrapper = Text("OCR + LLM Prompt", font_size=36, color=DIM)
        arrow = Text("->", font_size=36, color=DIM).next_to(wrapper, RIGHT, buff=0.3)
        ship = Text("Ship it", font_size=36, color=DIM).next_to(arrow, RIGHT, buff=0.3)
        approach = VGroup(wrapper, arrow, ship).move_to(ORIGIN + UP * 1)

        self.play(FadeIn(approach), run_time=0.5)
        self.wait(0.8)

        # FAILED stamp
        failed = Text("FAILED", font_size=80, color=RED, weight=BOLD)
        failed.move_to(ORIGIN)
        failed.set_opacity(0)

        self.play(
            approach.animate.set_opacity(0.2),
            run_time=0.3,
        )
        self.play(
            FadeIn(failed, scale=1.4),
            run_time=0.3,
        )
        self.wait(1.5)

        # Hallucination examples
        self.play(FadeOut(VGroup(approach, failed)), run_time=0.4)

        h1 = Text("AI hallucinated part numbers", font_size=28, color=RED)
        h2 = Text('UI felt like a "generic chatbot"', font_size=28, color=RED)
        h3 = Text("Zero consumer trust", font_size=28, color=RED)

        problems = VGroup(h1, h2, h3).arrange(DOWN, buff=0.5).move_to(ORIGIN)

        for i, p in enumerate(problems):
            self.play(FadeIn(p, shift=LEFT * 0.2), run_time=0.35)
            self.wait(0.5)

        self.wait(1)
        self.play(FadeOut(problems), run_time=0.5)


# ═══════════════════════════════════════════════════════════════════
# SCENE 5: Architecture — Systems Thinking
# "Fully decoupled Next.js architecture"
# ═══════════════════════════════════════════════════════════════════
class Scene05_Architecture(Scene):
    def construct(self):
        self.camera.background_color = BG

        title = Text("Systems Thinking", font_size=40, color=WHITE, weight=BOLD)
        title.to_edge(UP, buff=0.8)
        self.play(FadeIn(title, shift=DOWN * 0.15), run_time=0.5)

        # Three layers
        def make_box(label, sub, color, w=5, h=1.2):
            rect = RoundedRectangle(
                width=w, height=h, corner_radius=0.15,
                fill_color=color, fill_opacity=0.1,
                stroke_color=color, stroke_width=1.5,
            )
            lbl = Text(label, font_size=22, color=WHITE, weight=BOLD)
            sublbl = Text(sub, font_size=14, color=DIM)
            grp = VGroup(lbl, sublbl).arrange(DOWN, buff=0.1).move_to(rect)
            return VGroup(rect, grp)

        frontend = make_box("Frontend Layer", "Next.js App Router + React State Machine", EMERALD)
        api = make_box("API Route", "/api/analyze — File Validation + Routing", BLUE_ACC)
        service = make_box("AI Service Layer", "OCR + Market Rates + Anomaly Detection", VIOLET)

        layers = VGroup(frontend, api, service).arrange(DOWN, buff=0.4).move_to(ORIGIN + DOWN * 0.3)

        # Stagger in
        for i, layer in enumerate(layers):
            self.play(FadeIn(layer, shift=UP * 0.2), run_time=0.4)
            self.wait(0.2)

        # Arrows between layers
        arr1 = Arrow(
            frontend.get_bottom(), api.get_top(),
            buff=0.1, color=DIM, stroke_width=1.5,
        )
        arr2 = Arrow(
            api.get_bottom(), service.get_top(),
            buff=0.1, color=DIM, stroke_width=1.5,
        )
        self.play(Create(arr1), Create(arr2), run_time=0.5)

        # "Decoupled" label
        decouple = Text(
            "Fully Decoupled — Production Ready",
            font_size=18, color=EMERALD,
        ).to_edge(DOWN, buff=0.8)
        self.play(FadeIn(decouple, shift=UP * 0.1), run_time=0.4)

        self.wait(2)
        self.play(FadeOut(VGroup(title, layers, arr1, arr2, decouple)), run_time=0.5)


# ═══════════════════════════════════════════════════════════════════
# SCENE 6: Liquid Glass — SVG technique
# "SVG fractal noise and displacement mapping"
# ═══════════════════════════════════════════════════════════════════
class Scene06_LiquidGlass(Scene):
    def construct(self):
        self.camera.background_color = BG

        title = Text("Liquid Glass Engineering", font_size=38, color=WHITE, weight=BOLD)
        title.to_edge(UP, buff=0.9)
        self.play(FadeIn(title, shift=DOWN * 0.15), run_time=0.5)

        # Pipeline visualization
        steps = [
            ("feTurbulence", "Fractal Noise\nGeneration", VIOLET),
            ("feDisplacementMap", "Optical\nDistortion", BLUE_ACC),
            ("backdrop-blur", "Glass\nRefraction", EMERALD),
        ]

        boxes = []
        for label, sub, color in steps:
            rect = RoundedRectangle(
                width=2.8, height=1.8, corner_radius=0.15,
                fill_color=color, fill_opacity=0.08,
                stroke_color=color, stroke_width=1.5,
            )
            lbl = Text(label, font_size=16, color=color, weight=BOLD)
            sublbl = Text(sub, font_size=13, color=DIM, line_spacing=0.9)
            content = VGroup(lbl, sublbl).arrange(DOWN, buff=0.2).move_to(rect)
            boxes.append(VGroup(rect, content))

        pipeline = VGroup(*boxes).arrange(RIGHT, buff=0.5).move_to(ORIGIN + UP * 0.2)

        for i, box in enumerate(boxes):
            self.play(FadeIn(box, shift=UP * 0.15), run_time=0.4)
            self.wait(0.2)

        # Arrows
        arrows = []
        for i in range(len(boxes) - 1):
            arr = Arrow(
                boxes[i].get_right(), boxes[i + 1].get_left(),
                buff=0.1, color=DIM, stroke_width=1.5,
            )
            arrows.append(arr)
        self.play(*[Create(a) for a in arrows], run_time=0.4)

        # Three layer label
        layer_txt = Text(
            "3-Layer Compositing: Distorted BG  |  Specular Highlights  |  Crisp Content",
            font_size=16, color=DIM,
        ).to_edge(DOWN, buff=1)
        self.play(FadeIn(layer_txt, shift=UP * 0.1), run_time=0.4)

        self.wait(2)
        self.play(FadeOut(VGroup(title, pipeline, *arrows, layer_txt)), run_time=0.5)


# ═══════════════════════════════════════════════════════════════════
# SCENE 7: The Overcharge — $370 markup reveal
# "A three hundred and seventy dollar markup"
# ═══════════════════════════════════════════════════════════════════
class Scene07_OverchargeReveal(Scene):
    def construct(self):
        self.camera.background_color = BG

        # Alternator comparison
        item = Text("Alternator Replacement", font_size=32, color=WHITE, weight=BOLD)
        item.to_edge(UP, buff=1.5)
        self.play(FadeIn(item, shift=DOWN * 0.15), run_time=0.4)

        # Billed vs Fair
        billed_label = Text("BILLED", font_size=14, color=DIM)
        billed_val = Text("$450", font_size=56, color=RED, weight=BOLD)
        billed_grp = VGroup(billed_label, billed_val).arrange(DOWN, buff=0.2)

        fair_label = Text("FAIR VALUE", font_size=14, color=DIM)
        fair_val = Text("$180", font_size=56, color=EMERALD, weight=BOLD)
        fair_grp = VGroup(fair_label, fair_val).arrange(DOWN, buff=0.2)

        comparison = VGroup(billed_grp, fair_grp).arrange(RIGHT, buff=2).move_to(ORIGIN)

        self.play(FadeIn(billed_grp, shift=LEFT * 0.3), run_time=0.4)
        self.play(FadeIn(fair_grp, shift=RIGHT * 0.3), run_time=0.4)
        self.wait(0.5)

        # Markup reveal
        markup = Text("+$270 Markup", font_size=40, color=RED, weight=BOLD)
        markup.next_to(comparison, DOWN, buff=0.8)
        self.play(FadeIn(markup, scale=1.2), run_time=0.4)
        self.wait(1)

        # Transition to blinker fluid
        self.play(FadeOut(VGroup(item, comparison, markup)), run_time=0.5)

        # Blinker Fluid fraud
        fraud_item = Text('"Blinker Fluid"', font_size=40, color=WHITE, weight=BOLD)
        fraud_price = Text("$50.00", font_size=36, color=RED)
        fraud_label = Text("FRAUD DETECTED", font_size=28, color=RED, weight=BOLD)
        fraud_desc = Text(
            "This automotive part does not exist.",
            font_size=22, color=DIM,
        )

        fraud_grp = VGroup(fraud_item, fraud_price, fraud_label, fraud_desc).arrange(
            DOWN, buff=0.4,
        ).move_to(ORIGIN)

        self.play(FadeIn(fraud_item, shift=UP * 0.15), run_time=0.4)
        self.play(FadeIn(fraud_price), run_time=0.3)
        self.wait(0.5)
        self.play(FadeIn(fraud_label, scale=1.3), run_time=0.35)
        self.play(FadeIn(fraud_desc, shift=UP * 0.1), run_time=0.3)
        self.wait(1.5)
        self.play(FadeOut(fraud_grp), run_time=0.5)


# ═══════════════════════════════════════════════════════════════════
# SCENE 8: Closing — "This is FairQuote"
# ═══════════════════════════════════════════════════════════════════
class Scene08_Closing(Scene):
    def construct(self):
        self.camera.background_color = BG

        tagline = Text(
            "Returning power\nto the consumer.",
            font_size=36, color=DIM, weight=LIGHT,
            line_spacing=1.4,
        )
        tagline.move_to(ORIGIN + UP * 0.5)
        self.play(FadeIn(tagline, shift=UP * 0.15), run_time=0.6)
        self.wait(1)

        brand = Text("FairQuote", font_size=72, color=WHITE, weight=BOLD)
        brand.move_to(ORIGIN)

        self.play(
            ReplacementTransform(tagline, brand),
            run_time=0.8,
        )
        self.wait(2)
        self.play(FadeOut(brand), run_time=0.8)
        self.wait(0.5)
