"""Seed the database with example templates if empty."""
from __future__ import annotations

import json
import uuid
from datetime import datetime, timezone

from app.database import get_connection


def _now() -> str:
    return datetime.now(timezone.utc).isoformat()


XFINITY_PURPLE = "#6838C0"
COMCAST_TEXT = "#1A1A1A"
COMCAST_MUTED = "#888888"
COMCAST_BORDER = "#E5E5E7"

SEED_TEMPLATES = [
    {
        "name": "Welcome to Xfinity",
        "subject": "Welcome to Xfinity — let's get you connected",
        "preview_text": "Your Xfinity account is ready to go",
        "content": [
            {
                "id": str(uuid.uuid4()),
                "type": "image",
                "properties": {
                    "src": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=200&fit=crop",
                    "alt": "Connected home with Xfinity",
                    "width": "100%",
                    "alignment": "center",
                    "padding": 0,
                },
            },
            {
                "id": str(uuid.uuid4()),
                "type": "text",
                "properties": {
                    "content": "<h1 style='margin:0;color:#6838C0;'>Welcome to Xfinity</h1>",
                    "fontSize": 24,
                    "color": XFINITY_PURPLE,
                    "alignment": "center",
                    "padding": 24,
                },
            },
            {
                "id": str(uuid.uuid4()),
                "type": "text",
                "properties": {
                    "content": (
                        "Thanks for choosing Xfinity. Your account is set up and ready — "
                        "manage your internet, TV, and mobile services from the Xfinity app "
                        "or your online account."
                    ),
                    "fontSize": 16,
                    "color": "#555555",
                    "alignment": "center",
                    "padding": 16,
                },
            },
            {
                "id": str(uuid.uuid4()),
                "type": "button",
                "properties": {
                    "text": "Go to My Account",
                    "url": "https://www.xfinity.com/myaccount",
                    "backgroundColor": XFINITY_PURPLE,
                    "textColor": "#FFFFFF",
                    "borderRadius": 6,
                    "alignment": "center",
                    "padding": 24,
                },
            },
            {
                "id": str(uuid.uuid4()),
                "type": "divider",
                "properties": {
                    "color": COMCAST_BORDER,
                    "thickness": 1,
                    "width": 80,
                    "padding": 16,
                },
            },
            {
                "id": str(uuid.uuid4()),
                "type": "text",
                "properties": {
                    "content": (
                        "Need setup help? Chat with us in the Xfinity app or call "
                        "1-800-XFINITY — we're here 24/7."
                    ),
                    "fontSize": 14,
                    "color": COMCAST_MUTED,
                    "alignment": "center",
                    "padding": 16,
                },
            },
        ],
    },
    {
        "name": "Gigabit Upgrade Offer",
        "subject": "Upgrade to Gigabit Internet — limited-time offer",
        "preview_text": "Faster speeds for streaming, gaming, and work",
        "content": [
            {
                "id": str(uuid.uuid4()),
                "type": "text",
                "properties": {
                    "content": "<h1 style='margin:0;color:#6838C0;'>GIGABIT INTERNET</h1>",
                    "fontSize": 32,
                    "color": XFINITY_PURPLE,
                    "alignment": "center",
                    "padding": 32,
                },
            },
            {
                "id": str(uuid.uuid4()),
                "type": "text",
                "properties": {
                    "content": "<h2 style='margin:0;'>Upgrade your home connection</h2>",
                    "fontSize": 20,
                    "color": COMCAST_TEXT,
                    "alignment": "center",
                    "padding": 8,
                },
            },
            {
                "id": str(uuid.uuid4()),
                "type": "spacer",
                "properties": {"height": 16},
            },
            {
                "id": str(uuid.uuid4()),
                "type": "image",
                "properties": {
                    "src": "https://images.unsplash.com/photo-1544197150-b99a580bb7a0?w=600&h=300&fit=crop",
                    "alt": "High-speed internet at home",
                    "width": "100%",
                    "alignment": "center",
                    "padding": 16,
                },
            },
            {
                "id": str(uuid.uuid4()),
                "type": "text",
                "properties": {
                    "content": (
                        "Get Xfinity Gigabit Internet with download speeds up to 1.2 Gbps. "
                        "Perfect for 4K streaming, video calls, and smart home devices."
                    ),
                    "fontSize": 16,
                    "color": "#555555",
                    "alignment": "center",
                    "padding": 16,
                },
            },
            {
                "id": str(uuid.uuid4()),
                "type": "button",
                "properties": {
                    "text": "See Upgrade Options",
                    "url": "https://www.xfinity.com/learn/internet-service",
                    "backgroundColor": XFINITY_PURPLE,
                    "textColor": "#FFFFFF",
                    "borderRadius": 6,
                    "alignment": "center",
                    "padding": 24,
                },
            },
            {
                "id": str(uuid.uuid4()),
                "type": "text",
                "properties": {
                    "content": "Offer available to eligible Xfinity Internet customers. Terms apply.",
                    "fontSize": 14,
                    "color": COMCAST_MUTED,
                    "alignment": "center",
                    "padding": 16,
                },
            },
        ],
    },
    {
        "name": "Bill Payment Reminder",
        "subject": "Your Xfinity bill is ready",
        "preview_text": "View and pay your statement online",
        "content": [
            {
                "id": str(uuid.uuid4()),
                "type": "text",
                "properties": {
                    "content": "<h1 style='margin:0;'>Your bill is ready</h1>",
                    "fontSize": 24,
                    "color": COMCAST_TEXT,
                    "alignment": "center",
                    "padding": 32,
                },
            },
            {
                "id": str(uuid.uuid4()),
                "type": "text",
                "properties": {
                    "content": (
                        "Your latest Xfinity statement is available. Sign in to view details, "
                        "set up Auto Pay, or make a one-time payment — it only takes a minute."
                    ),
                    "fontSize": 16,
                    "color": "#555555",
                    "alignment": "center",
                    "padding": 16,
                },
            },
            {
                "id": str(uuid.uuid4()),
                "type": "divider",
                "properties": {
                    "color": COMCAST_BORDER,
                    "thickness": 1,
                    "width": 100,
                    "padding": 16,
                },
            },
            {
                "id": str(uuid.uuid4()),
                "type": "button",
                "properties": {
                    "text": "Pay My Bill",
                    "url": "https://www.xfinity.com/myaccount/billing",
                    "backgroundColor": XFINITY_PURPLE,
                    "textColor": "#FFFFFF",
                    "borderRadius": 6,
                    "alignment": "center",
                    "padding": 24,
                },
            },
            {
                "id": str(uuid.uuid4()),
                "type": "spacer",
                "properties": {"height": 24},
            },
            {
                "id": str(uuid.uuid4()),
                "type": "text",
                "properties": {
                    "content": (
                        "Questions about your bill? Visit xfinity.com/support or message us "
                        "through the Xfinity app."
                    ),
                    "fontSize": 14,
                    "color": COMCAST_MUTED,
                    "alignment": "center",
                    "padding": 16,
                },
            },
        ],
    },
]


def seed_if_empty() -> None:
    conn = get_connection()
    try:
        count = conn.execute("SELECT COUNT(*) FROM templates").fetchone()[0]
        if count > 0:
            return

        now = _now()
        for tmpl in SEED_TEMPLATES:
            conn.execute(
                """INSERT INTO templates (id, name, subject, content, preview_text, created_at, updated_at)
                   VALUES (?, ?, ?, ?, ?, ?, ?)""",
                (
                    str(uuid.uuid4()),
                    tmpl["name"],
                    tmpl["subject"],
                    json.dumps(tmpl["content"]),
                    tmpl["preview_text"],
                    now,
                    now,
                ),
            )
        conn.commit()
    finally:
        conn.close()


SEED_CONTENT = [
    {
        "key": "welcome.headline",
        "description": "Hero headline on the welcome email",
        "translations": {
            "en": "Welcome to MailCraft",
            "es": "Bienvenido a MailCraft",
        },
    },
    {
        "key": "footer.unsubscribe",
        "description": "Legal unsubscribe line",
        "translations": {
            "en": "Unsubscribe",
            "fr": "Se désabonner",
        },
    },
    {
        "key": "cta.shop_now",
        "description": "Primary commerce call to action",
        "translations": {
            "en": "Shop now",
        },
    },
]


def seed_content_if_empty() -> None:
    conn = get_connection()
    try:
        count = conn.execute("SELECT COUNT(*) FROM content_entries").fetchone()[0]
        if count > 0:
            return

        now = _now()
        for row in SEED_CONTENT:
            entry_id = str(uuid.uuid4())
            conn.execute(
                """INSERT INTO content_entries (id, key, description, created_at, updated_at)
                   VALUES (?, ?, ?, ?, ?)""",
                (
                    entry_id,
                    row["key"],
                    row["description"],
                    now,
                    now,
                ),
            )
            for locale, value in row["translations"].items():
                conn.execute(
                    """INSERT INTO content_translations (id, entry_id, locale, value, updated_at)
                       VALUES (?, ?, ?, ?, ?)""",
                    (str(uuid.uuid4()), entry_id, locale, value, now),
                )
        conn.commit()
    finally:
        conn.close()
