import Toybox.ActivityMonitor;
import Toybox.Application;
import Toybox.Graphics;
import Toybox.Lang;
import Toybox.Math;
import Toybox.System;
import Toybox.Time;
import Toybox.WatchUi;

// Wymiary podane sa dla tarczy 400x400 i skalowane do ekranu.
class AnalogView extends WatchUi.WatchFace {
    private const LIGHT = 0xEFEFEF;
    private const SILVER = 0xB3B3B3;
    private const DARK = 0x878787;
    private const RED = 0xE24B4A;
    private const CENTER = Graphics.TEXT_JUSTIFY_CENTER | Graphics.TEXT_JUSTIFY_VCENTER;
    private const DAYS = ["nd", "pn", "wt", "śr", "cz", "pt", "sb"] as Array<String>;

    private var _asleep as Boolean = false;
    private var _cx as Float = 0.0;
    private var _cy as Float = 0.0;
    private var _k as Float = 1.0;
    private var _big as Graphics.FontType = Graphics.FONT_SMALL;
    private var _small as Graphics.FontType = Graphics.FONT_XTINY;
    private var _ring as Graphics.VectorFont?;

    function initialize() {
        WatchFace.initialize();
    }

    function onLayout(dc as Dc) as Void {
        _k = dc.getWidth() / 400.0;
        var big = vector(44);
        var small = vector(29);
        if (big != null) { _big = big; }
        if (small != null) { _small = small; }
        _ring = vector(25);
    }

    private function vector(size as Number) as Graphics.VectorFont? {
        return Graphics.getVectorFont({
            :face => ["RobotoCondensedBold", "RobotoCondensedRegular", "RobotoRegular"],
            :size => (size * _k).toNumber()
        });
    }

    function onEnterSleep() as Void {
        _asleep = true;
        WatchUi.requestUpdate();
    }

    function onExitSleep() as Void {
        _asleep = false;
        WatchUi.requestUpdate();
    }

    function onUpdate(dc as Dc) as Void {
        var t = System.getClockTime();
        _cx = dc.getWidth() / 2.0;
        _cy = dc.getHeight() / 2.0;
        dc.setColor(Graphics.COLOR_BLACK, Graphics.COLOR_BLACK);
        dc.clear();
        dc.setAntiAlias(true);

        if (_asleep) {
            drawAod(dc, t);
            return;
        }

        var full = Application.Properties.getValue("full") as Boolean;
        var red = Application.Properties.getValue("red") as Boolean;
        if (full) { drawRing(dc); }
        drawMarks(dc, full);
        drawInfo(dc, full);

        var s = full ? 1.0 : 1.12;
        var min = t.min + t.sec / 60.0;
        var hour = (t.hour % 12) + min / 60.0;
        drawHand(dc, hour * 30, 95 * s, 9.0);
        drawHand(dc, min * 6, 146 * s, 7.0);
        dc.setColor(red ? RED : 0xD1D1D1, Graphics.COLOR_TRANSPARENT);
        radial(dc, t.sec * 6, -28.0, 156 * s, 3.0);
        dc.setColor(SILVER, Graphics.COLOR_TRANSPARENT);
        dc.fillCircle(_cx, _cy, 8 * _k);
        dc.setColor(Graphics.COLOR_BLACK, Graphics.COLOR_TRANSPARENT);
        dc.fillCircle(_cx, _cy, 3 * _k);
    }

    // Always-on: cienkie, przygaszone linie, przesuwane co minute.
    private function drawAod(dc as Dc, t as System.ClockTime) as Void {
        _cx += ((t.min % 5) - 2) * 3;
        _cy += (((t.min / 5) % 5) - 2) * 3;
        dc.setColor(0x5E5E5E, Graphics.COLOR_TRANSPARENT);
        for (var i = 0; i < 12; i++) {
            radial(dc, i * 30, 174.0, 190.0, 2.0);
        }
        dc.setColor(SILVER, Graphics.COLOR_TRANSPARENT);
        radial(dc, ((t.hour % 12) + t.min / 60.0) * 30, 0.0, 104.0, 5.0);
        radial(dc, t.min * 6, 0.0, 164.0, 3.0);
    }

    private function drawRing(dc as Dc) as Void {
        dc.setColor(0xD1D1D1, Graphics.COLOR_TRANSPARENT);
        dc.fillPolygon([pt(0, 0.0, 198.0), pt(0, 10.0, 180.0), pt(0, -10.0, 180.0)]);
        for (var i = 1; i < 24; i++) {
            var deg = i * 15;
            if (i % 2 == 1) {
                dc.setColor(DARK, Graphics.COLOR_TRANSPARENT);
                radial(dc, deg, 180.0, 194.0, 2.5);
                continue;
            }
            dc.setColor(SILVER, Graphics.COLOR_TRANSPARENT);
            var p = pt(deg, 0.0, 186.0);
            var ring = _ring;
            if (ring != null) {
                dc.drawAngledText(p[0], p[1], ring, i.toString(), CENTER, 360 - deg);
            } else {
                dc.drawText(p[0], p[1], _small, i.toString(), CENTER);
            }
        }
    }

    private function drawMarks(dc as Dc, full as Boolean) as Void {
        var r = full ? 171.0 : 197.0;
        for (var i = 0; i < 60; i++) {
            if (i % 5 == 0) {
                dc.setColor(LIGHT, Graphics.COLOR_TRANSPARENT);
                radial(dc, i * 6, r - ((full && i % 15 == 0) ? 14 : 26), r, 7.0);
            } else {
                dc.setColor(DARK, Graphics.COLOR_TRANSPARENT);
                radial(dc, i * 6, r - 9, r, 1.5);
            }
        }
    }

    private function drawInfo(dc as Dc, full as Boolean) as Void {
        var now = Time.Gregorian.info(Time.now(), Time.FORMAT_SHORT);
        if (!full) {
            dc.setColor(SILVER, Graphics.COLOR_TRANSPARENT);
            dc.setPenWidth(1);
            dc.drawRectangle(_cx + 116 * _k, _cy - 17 * _k, 44 * _k, 34 * _k);
            text(dc, 138, 0, _small, now.day.toString(), LIGHT);
            return;
        }
        text(dc, 0, -137, _big, "12", LIGHT);
        text(dc, 0, 137, _big, "6", LIGHT);
        text(dc, -139, 0, _big, "9", LIGHT);
        text(dc, 139, 0, _big, "3", LIGHT);

        var steps = ActivityMonitor.getInfo().steps;
        text(dc, -86, 0, _small, steps == null ? "--" : steps.toString(), 0xD1D1D1);
        text(dc, 86, 0, _small, System.getSystemStats().battery.format("%d") + "%", 0xD1D1D1);
        text(dc, 0, 84, _small, DAYS[(now.day_of_week as Number) - 1] + " "
            + now.day + "." + now.month, 0xD1D1D1);
    }

    private function text(dc as Dc, x as Number, y as Number, font as Graphics.FontType,
            s as String, color as Number) as Void {
        dc.setColor(color, Graphics.COLOR_TRANSPARENT);
        dc.drawText(_cx + x * _k, _cy + y * _k, font, s, CENTER);
    }

    // Wskazowka z dwoch polowek, jasnej i ciemnej, jak szlifowany metal.
    private function drawHand(dc as Dc, deg as Numeric, len as Float, w as Float) as Void {
        var tip = pt(deg, 0.0, len);
        var tail = pt(deg, 0.0, -14.0);
        dc.setColor(DARK, Graphics.COLOR_TRANSPARENT);
        dc.fillPolygon([tip, pt(deg, w, len * 0.8), pt(deg, w * 0.6, -14.0), tail]);
        dc.setColor(LIGHT, Graphics.COLOR_TRANSPARENT);
        dc.fillPolygon([tip, tail, pt(deg, -w * 0.6, -14.0), pt(deg, -w, len * 0.8)]);
    }

    private function radial(dc as Dc, deg as Numeric, r1 as Numeric, r2 as Numeric, w as Float) as Void {
        var h = w / 2;
        dc.fillPolygon([pt(deg, -h, r1), pt(deg, -h, r2), pt(deg, h, r2), pt(deg, h, r1)]);
    }

    // side: w bok od osi, r: od srodka; 0 stopni = godzina 12.
    private function pt(deg as Numeric, side as Numeric, r as Numeric) as Graphics.Point2D {
        var a = Math.toRadians(deg);
        var sn = Math.sin(a);
        var cs = Math.cos(a);
        return [(_cx + (r * sn + side * cs) * _k).toFloat(),
                (_cy + (side * sn - r * cs) * _k).toFloat()];
    }
}
