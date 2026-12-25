/* =========================================
   CATHOLIC MISSAL - MAIN JAVASCRIPT
========================================= */


/* =========================================
   HOME PAGE DATE
========================================= */

const dateLine = document.querySelector(".date-line");

if (dateLine) {

    const today = new Date();

    dateLine.textContent =
        today.toLocaleDateString("en-GB", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

}


/* =========================================
   GET SELECTED MASS DATE
========================================= */

function getSelectedMassDate() {

    const params =
        new URLSearchParams(window.location.search);

    const selectedDate =
        params.get("date");

    if (selectedDate) {

        return new Date(
            selectedDate + "T12:00:00"
        );

    }

    return new Date();

}


/* =========================================
   DAILY MASS DATE
========================================= */

const massDate =
    document.querySelector("#massDate");

if (massDate) {

    const dateToDisplay =
        getSelectedMassDate();

    massDate.textContent =
        dateToDisplay.toLocaleDateString("en-GB", {
            timeZone: "Africa/Lagos",
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

}


/* =========================================
   LITURGICAL DAY
========================================= */

const liturgicalDay =
    document.querySelector("#liturgicalDay");

if (liturgicalDay) {

    const dateToDisplay =
        getSelectedMassDate();

    const year =
        dateToDisplay.getFullYear();

    const month =
        String(dateToDisplay.getMonth() + 1)
            .padStart(2, "0");

    const day =
        String(dateToDisplay.getDate())
            .padStart(2, "0");

    const dateKey =
        year + "-" + month + "-" + day;


    const liturgicalDays = {

        "2026-12-15":
            "Tuesday of the 3rd Week of Advent",

        "2026-12-16":
            "Wednesday of the 3rd Week of Advent",

        "2026-12-17":
            "17 December",

        "2026-12-18":
            "18 December",

        "2026-12-19":
            "19 December",

        "2026-12-20":
            "4th Sunday of Advent",

        "2026-12-21":
            "21 December",

        "2026-12-22":
            "22 December",

        "2026-12-23":
            "23 December",

        "2026-12-24":
            "24 December",

        "2026-12-25":
            "Christmas Day — Solemnity",

        "2026-12-26":
            "Saint Stephen, the First Martyr",

        "2026-12-27":
            "The Holy Family",

        "2026-12-28":
            "The Holy Innocents, Martyrs",

        "2026-12-29":
            "5th Day within the Octave of Christmas",

        "2026-12-30":
            "6th Day within the Octave of Christmas",

        "2026-12-31":
            "7th Day within the Octave of Christmas",

        "2027-01-01":
            "Mary, the Holy Mother of God — Solemnity",

        "2027-01-02":
            "Saints Basil the Great and Gregory Nazianzen, Bishops, Doctors",

        "2027-01-03":
            "The Epiphany of the Lord — Solemnity",

        "2027-01-04":
            "Monday after Epiphany Sunday",

        "2027-01-05":
            "Tuesday after Epiphany Sunday",

        "2027-01-06":
            "Wednesday after Epiphany Sunday",

        "2027-01-07":
            "Thursday after Epiphany Sunday — or Saint Raymond of Penyafort",

        "2027-01-08":
            "Friday after Epiphany Sunday",

        "2027-01-09":
            "Saturday after Epiphany Sunday",

        "2027-01-10":
            "The Baptism of the Lord — Feast",

        "2027-01-11":
            "Monday of the 1st Week in Ordinary Time",

        "2027-01-12":
            "Tuesday of the 1st Week in Ordinary Time",

        "2027-01-13":
            "Wednesday of the 1st Week in Ordinary Time — or Saint Hilary",

        "2027-01-14":
            "Thursday of the 1st Week in Ordinary Time",

        "2027-01-15":
            "Friday of the 1st Week in Ordinary Time",

        "2027-01-16":
            "Saturday of the 1st Week in Ordinary Time — or Saturday memorial of the Blessed Virgin Mary",

        "2027-01-17":
            "2nd Sunday in Ordinary Time",

        "2027-01-18":
            "Monday of the 2nd Week in Ordinary Time",

        "2027-01-19":
            "Tuesday of the 2nd Week in Ordinary Time — or Saint Fabian, Pope, Martyr — or Saint Sebastian, Martyr",

        "2027-01-20":
            "Blessed Cyprian Michael Iwene Tansi, Priest — Feast",

        "2027-01-21":
            "Saint Agnes, Virgin, Martyr",

        "2027-01-22":
            "Friday of the 2nd Week in Ordinary Time — or Saint Vincent",

        "2027-01-23":
            "Saturday of the 2nd Week in Ordinary Time — or Saturday memorial of the Blessed Virgin Mary",

        "2027-01-24":
            "3rd Sunday in Ordinary Time — Sunday of the Word of God",

        "2027-01-25":
            "The Conversion of Saint Paul, Apostle — Feast",

        "2027-01-26":
            "Saints Timothy and Titus, Bishops",

        "2027-01-27":
            "Wednesday of the 3rd Week in Ordinary Time — or Saint Angela Merici, Virgin",

        "2027-01-28":
            "Saint Thomas Aquinas, Priest, Doctor",

        "2027-01-29":
            "Friday of the 3rd Week in Ordinary Time",

        "2027-01-30":
            "Saturday of the 3rd Week in Ordinary Time — or Saturday memorial of the Blessed Virgin Mary",

        "2027-01-31":
            "4th Sunday in Ordinary Time"
    };


    liturgicalDay.textContent =
        liturgicalDays[dateKey] ||
        "Daily Mass";

}


/* =========================================
   DAILY READING REFERENCES
   NIGERIA - DECEMBER 2026
========================================= */

const firstReadingReference =
    document.querySelector("#firstReadingReference");

const psalmReference =
    document.querySelector("#psalmReference");

const gospelReference =
    document.querySelector("#gospelReference");
const secondReadingReference =
    document.querySelector("#secondReadingReference");


if (
    firstReadingReference ||
    psalmReference ||
    secondReadingReference ||
    gospelReference
) {

    const dateToDisplay =
        getSelectedMassDate();

    const year =
        dateToDisplay.getFullYear();

    const month =
        String(dateToDisplay.getMonth() + 1)
            .padStart(2, "0");

    const day =
        String(dateToDisplay.getDate())
            .padStart(2, "0");

    const dateKey =
        year + "-" + month + "-" + day;


    const readings = {

        "2026-12-01": {
            first: "Isaiah 11:1–10",
            psalm: "Psalm 71(72):1–2, 7–8, 12–13, 17",
            gospel: "Luke 10:21–24"
        },

        "2026-12-02": {
            first: "Isaiah 25:6–10",
            psalm: "Psalm 22(23)",
            gospel: "Matthew 15:29–37"
        },

        "2026-12-03": {
            first: "Isaiah 26:1–6",
            psalm: "Psalm 117(118):1, 8–9, 19–21, 25–27",
            gospel: "Matthew 7:21, 24–27"
        },

        "2026-12-04": {
            first: "Isaiah 29:17–24",
            psalm: "Psalm 26(27):1, 4, 13–14",
            gospel: "Matthew 9:27–31"
        },

        "2026-12-05": {
            first: "Isaiah 30:19–21, 23–26",
            psalm: "Psalm 146(147):1–6",
            gospel: "Matthew 9:35–10:1, 5–8"
        },

        "2026-12-06": {
            first: "Isaiah 40:1–5, 9–11",
            psalm: "Psalm 84(85):9–14",
            second: "2 Peter 3:8–14",
            gospel: "Mark 1:1–8"
        },

        "2026-12-07": {
            first: "Isaiah 35:1–10",
            psalm: "Psalm 84(85):9–14",
            gospel: "Luke 5:17–26"
        },

        "2026-12-08": {
            first: "Genesis 3:9–15, 20",
            psalm: "Psalm 97(98):1–4",
            second: "Ephesians 1:3–6, 11–12",
            gospel: "Luke 1:26–38"
        },

        "2026-12-09": {
            first: "Isaiah 40:25–31",
            psalm: "Psalm 102(103):1–4, 8, 10",
            gospel: "Matthew 11:28–30"
        },

        "2026-12-10": {
            first: "Isaiah 41:13–20",
            psalm: "Psalm 144(145):1, 9–13a",
            gospel: "Matthew 11:11–15"
        },

        "2026-12-11": {
            first: "Isaiah 48:17–19",
            psalm: "Psalm 1:1–4, 6",
            gospel: "Matthew 11:16–19"
        },

        "2026-12-12": {
            first: "Ecclesiasticus 48:1–4, 9–12",
            psalm: "Psalm 79(80):2–3, 15–16, 18–19",
            gospel: "Matthew 17:10–13"
        },

        "2026-12-13": {
            first: "Isaiah 61:1–2, 10–11",
            psalm: "Luke 1:46–50, 53–54",
            second: "1 Thessalonians 5:16–24",
            gospel: "John 1:6–8, 19–28"
        },

        "2026-12-14": {
            first: "Numbers 24:2–7, 15–17",
            psalm: "Psalm 24(25):4–6, 7a–9",
            gospel: "Matthew 21:23–27"
        },

        "2026-12-15": {
            first: "Zephaniah 3:1–2, 9–13",
            psalm: "Psalm 33(34):2–3, 6–7, 16, 18–19, 23",
            gospel: "Matthew 21:28–32"
        },

        "2026-12-16": {
            first: "Isaiah 45:6–8, 18, 21–25",
            psalm: "Psalm 84(85)",
            gospel: "Luke 7:18–23"
        },

        "2026-12-17": {
            first: "Genesis 49:2, 8–10",
            psalm: "Psalm 71(72):1–4, 7–8, 17",
            gospel: "Matthew 1:1–17"
        },

        "2026-12-18": {
            first: "Jeremiah 23:5–8",
            psalm: "Psalm 71(72):1–2, 12–13, 18–19",
            gospel: "Matthew 1:18–24"
        },

        "2026-12-19": {
            first: "Judges 13:2–7, 24–25",
            psalm: "Psalm 70(71):3–6, 16–17",
            gospel: "Luke 1:5–25"
        },

        "2026-12-20": {
            first: "2 Samuel 7:1–5, 8–12, 14, 16",
            psalm: "Psalm 88(89):2–5, 27, 29",
            second: "Romans 16:25–27",
            gospel: "Luke 1:26–38"
        },

        "2026-12-21": {
            first: "Song of Songs 2:8–14",
            psalm: "Psalm 32(33):2–3, 11–12, 20–21",
            gospel: "Luke 1:39–45"
        },

        "2026-12-22": {
            first: "1 Samuel 1:24–28",
            psalm: "1 Samuel 2:1, 4–8",
            gospel: "Luke 1:46–56"
        },

        "2026-12-23": {
            first: "Malachi 3:1–4, 23–24",
            psalm: "Psalm 24(25):4–5, 8–9, 10, 14",
            gospel: "Luke 1:57–66"
        },

        "2026-12-24": {
            first: "2 Samuel 7:1–5, 8–12, 14, 16",
            psalm: "Psalm 88(89):2–5, 27, 29",
            gospel: "Luke 1:67–79"
        },

        "2026-12-25": {
            first: "Isaiah 52:7–10",
            psalm: "Psalm 97(98):1, 2–3b, 3c–4, 5–6",
            second: "Hebrews 1:1–6",
            gospel: "John 1:1–18"
        },

        "2026-12-26": {
            first: "Acts 6:8–10; 7:54–59",
            psalm: "Psalm 30(31):3cd–4, 6, 8ab, 16bc, 17",
            gospel: "Matthew 10:17–22"
        },

        "2026-12-27": {
            first: "Sirach 3:2–6, 12–14",
            psalm: "Psalm 127(128):1–5",
            second: "Colossians 3:12–21",
            gospel: "Matthew 2:13–15, 19–23"
        },

        "2026-12-28": {
            first: "1 John 1:5—2:2",
            psalm: "Psalm 123(124):2–3, 4–5, 7b–8",
            gospel: "Matthew 2:13–18"
        },

        "2026-12-29": {
            first: "1 John 2:3–11",
            psalm: "Psalm 95(96):1–2a, 2b–3, 5b–6",
            gospel: "Luke 2:22–35"
        },

        "2026-12-30": {
            first: "1 John 2:12–17",
            psalm: "Psalm 95(96):7–8a, 8b–9, 10",
            gospel: "Luke 2:36–40"
        },

        "2026-12-31": {
            first: "1 John 2:18–21",
            psalm: "Psalm 95(96):1–2, 11–12, 13",
            gospel: "John 1:1–18"
        },

        "2027-01-01": {
            first:
                "Numbers 6:22–27",
            psalm:
                "Psalm 66(67):2–3, 5, 6, 8",
            second:
                "Galatians 4:4–7",
            gospel:
                "Luke 2:16–21"
        },

        "2027-01-02": {
            first:
                "1 John 2:22–28",
            psalm:
                "Psalm 97(98):1, 2–3ab, 3cd–4",
            gospel:
                "John 1:19–28"
        },

        "2027-01-03": {
            first:
                "Isaiah 60:1–6",
            psalm:
                "Psalm 71(72):1–2, 7–8, 10–11, 12–13",
            second:
                "Ephesians 3:2–3a, 5–6",
            gospel:
                "Matthew 2:1–12"
        },

        "2027-01-04": {
            first:
                "1 John 3:22—4:6",
            psalm:
                "Psalm 2:7bc–8, 10–11",
            gospel:
                "Matthew 4:12–17, 23–25"
        },

        "2027-01-05": {
            first:
                "1 John 4:7–10",
            psalm:
                "Psalm 71(72):1–2, 3–4, 7–8",
            gospel:
                "Mark 6:34–44"
        },

        "2027-01-06": {
            first:
                "1 John 4:11–18",
            psalm:
                "Psalm 71(72):1–2, 10, 12–13",
            gospel:
                "Mark 6:45–52"
        },

        "2027-01-07": {
            first:
                "1 John 4:19—5:4",
            psalm:
                "Psalm 71(72):1–2, 14–15bc, 17",
            gospel:
                "Luke 4:14–22"
        },

        "2027-01-08": {
            first:
                "1 John 5:5–13",
            psalm:
                "Psalm 147:12–13, 14–15, 19–20",
            gospel:
                "Luke 5:12–16"
        },

        "2027-01-09": {
            first:
                "1 John 5:14–21",
            psalm:
                "Psalm 149:1–2, 3–4, 5–6a, 9b",
            gospel:
                "John 3:22–30"
        },

        "2027-01-10": {
            first:
                "Isaiah 55:1–11",
            psalm:
                "Isaiah 12:2–3, 4bcd, 5–6",
            second:
                "1 John 5:1–9",
            gospel:
                "Mark 1:7–11"
        },

        "2027-01-11": {
            first:
                "Hebrews 1:1–6",
            psalm:
                "Psalm 96(97):1 and 2b, 6 and 7c, 9",
            gospel:
                "Mark 1:14–20"
        },

        "2027-01-12": {
            first:
                "Hebrews 2:5–12",
            psalm:
                "Psalm 8:2ab and 5, 6–7, 8–9",
            gospel:
                "Mark 1:21–28"
        },

        "2027-01-13": {
            first:
                "Hebrews 2:14–18",
            psalm:
                "Psalm 104(105):1–2, 3–4, 6–7, 8–9",
            gospel:
                "Mark 1:29–39"
        },

        "2027-01-14": {
            first:
                "Hebrews 3:7–14",
            psalm:
                "Psalm 94(95):6–7c, 8–9, 10–11",
            gospel:
                "Mark 1:40–45"
        },

        "2027-01-15": {
            first:
                "Hebrews 4:1–5, 11",
            psalm:
                "Psalm 77(78):3 and 4bc, 6c–7, 8",
            gospel:
                "Mark 2:1–12"
        },

        "2027-01-16": {
            first:
                "Hebrews 4:12–16",
            psalm:
                "Psalm 18(19):8, 9, 10, 15",
            gospel:
                "Mark 2:13–17"
        },

        "2027-01-17": {
            first:
                "1 Samuel 3:3b–10, 19",
            psalm:
                "Psalm 39(40):2, 4ab, 7–8a, 8b–9, 10",
            second:
                "1 Corinthians 6:13c–15a, 17–20",
            gospel:
                "John 1:35–42"
        },

        "2027-01-18": {
            first:
                "Hebrews 5:1–10",
            psalm:
                "Psalm 109(110):1, 2, 3, 4",
            gospel:
                "Mark 2:18–22"
        },

        "2027-01-19": {
            first:
                "Hebrews 6:10–20",
            psalm:
                "Psalm 110(111):1–2, 4–5, 9 and 10c",
            gospel:
                "Mark 2:23–28"
        },

        "2027-01-20": {
            first:
                "Philippians 2:1–11",
            psalm:
                "Isaiah 12:2–6",
            gospel:
                "Matthew 13:44–45"
        },

        "2027-01-21": {
            first:
                "Hebrews 7:25—8:6",
            psalm:
                "Psalm 39(40):7–8a, 8b–9, 10, 17",
            gospel:
                "Mark 3:7–12"
        },

        "2027-01-22": {
            first:
                "Hebrews 8:6–13",
            psalm:
                "Psalm 84(85):8 and 10, 11–12, 13–14",
            gospel:
                "Mark 3:13–19"
        },

        "2027-01-23": {
            first:
                "Hebrews 9:2–3, 11–14",
            psalm:
                "Psalm 46(47):2–3, 6–7, 8–9",
            gospel:
                "Mark 3:20–21"
        },

        "2027-01-24": {
            first:
                "Jonah 3:1–5, 10",
            psalm:
                "Psalm 24(25):4–5, 6–7, 8–9",
            second:
                "1 Corinthians 7:29–31",
            gospel:
                "Mark 1:14–20"
        },

        "2027-01-25": {
            first:
                "Acts 22:3–16",
            psalm:
                "Psalm 116(117):1bc, 2",
            gospel:
                "Mark 16:15–18"
        },

        "2027-01-26": {
            first:
                "2 Timothy 1:1–8",
            psalm:
                "Psalm 95(96):1–2a, 2b–3, 7–8a, 10",
            gospel:
                "Mark 3:31–35"
        },

        "2027-01-27": {
            first:
                "Hebrews 10:11–18",
            psalm:
                "Psalm 109(110):1, 2, 3, 4",
            gospel:
                "Mark 4:1–20"
        },

        "2027-01-28": {
            first:
                "Hebrews 10:19–25",
            psalm:
                "Psalm 23(24):1–2, 3–4ab, 5–6",
            gospel:
                "Mark 4:21–25"
        },

        "2027-01-29": {
            first:
                "Hebrews 10:32–39",
            psalm:
                "Psalm 36(37):3–4, 5–6, 23–24, 39–40",
            gospel:
                "Mark 4:26–34"
        },

        "2027-01-30": {
            first:
                "Hebrews 11:1–2, 8–19",
            psalm:
                "Luke 1:69–72, 73–75",
            gospel:
                "Mark 4:35–41"
        },

        "2027-01-31": {
            first:
                "Deuteronomy 18:15–20",
            psalm:
                "Psalm 94(95):1–2, 6–7, 8–9",
            second:
                "1 Corinthians 7:32–35",
            gospel:
                "Mark 1:21–28"
        }

    };


    const todayReadings =
        readings[dateKey];


    if (todayReadings) {

        if (firstReadingReference) {

            firstReadingReference.textContent =
                todayReadings.first;

        }


        if (psalmReference) {

            psalmReference.textContent =
                todayReadings.psalm;

        }


        if (secondReadingReference) {

    secondReadingReference.textContent =
        todayReadings.second ||
        "No Second Reading for today";

}

if (gospelReference) {

    gospelReference.textContent =
        todayReadings.gospel;

}

    } else {

        if (firstReadingReference) {

            firstReadingReference.textContent =
                "Reading reference unavailable";

        }


        if (psalmReference) {

            psalmReference.textContent =
                "Psalm reference unavailable";

        }


        if (gospelReference) {

            gospelReference.textContent =
                "Gospel reference unavailable";

        }

    }

}


/* =========================================
   LITURGICAL CALENDAR + DAILY INFORMATION
========================================= */

const calendarGrid = document.querySelector("#calendarGrid");
const prevBtn = document.querySelector("#prevMonth");
const nextBtn = document.querySelector("#nextMonth");
const calendarHeading = document.querySelector(".calendar-heading h2");

const calendarModal = document.querySelector("#calendarInfoModal");
const calendarInfoDate = document.querySelector("#calendarInfoDate");
const calendarInfoCelebration = document.querySelector("#calendarInfoCelebration");
const calendarInfoSeason = document.querySelector("#calendarInfoSeason");
const calendarInfoColor = document.querySelector("#calendarInfoColor");
const calendarColorSwatch = document.querySelector("#calendarColorSwatch");
const calendarMassLink = document.querySelector("#calendarMassLink");
const calendarModalCancel = document.querySelector("#calendarModalCancel");
const calendarModalClose = document.querySelector("#calendarModalClose");

const calendarCelebrations = {"2026-12-01":["Tuesday of the 1st week of Advent","Advent","Violet","violet"],"2026-12-02":["Wednesday of the 1st week of Advent","Advent","Violet","violet"],"2026-12-03":["Saint Francis Xavier, Priest","Advent","White","white"],"2026-12-04":["Friday of the 1st week of Advent","Advent","Violet","violet"],"2026-12-05":["Saturday of the 1st week of Advent","Advent","Violet","violet"],"2026-12-06":["2nd Sunday of Advent","Advent","Violet","violet"],"2026-12-07":["Saint Ambrose, Bishop, Doctor","Advent","White","white"],"2026-12-08":["The Immaculate Conception of the Blessed Virgin Mary","Advent","White","white"],"2026-12-09":["Wednesday of the 2nd week of Advent","Advent","Violet","violet"],"2026-12-10":["Thursday of the 2nd week of Advent","Advent","Violet","violet"],"2026-12-11":["Friday of the 2nd week of Advent","Advent","Violet","violet"],"2026-12-12":["Saturday of the 2nd week of Advent","Advent","Violet","violet"],"2026-12-13":["3rd Sunday of Advent","Advent","Rose","rose"],"2026-12-14":["Saint John of the Cross, Priest, Doctor","Advent","White","white"],"2026-12-15":["Tuesday of the 3rd week of Advent","Advent","Violet","violet"],"2026-12-16":["Wednesday of the 3rd week of Advent","Advent","Violet","violet"],"2026-12-17":["17 December","Advent","Violet","violet"],"2026-12-18":["18 December","Advent","Violet","violet"],"2026-12-19":["19 December","Advent","Violet","violet"],"2026-12-20":["4th Sunday of Advent","Advent","Violet","violet"],"2026-12-21":["21 December — commemoration of Saint Peter Canisius","Advent","Violet","violet"],"2026-12-22":["22 December","Advent","Violet","violet"],"2026-12-23":["23 December — commemoration of Saint John of Kęty","Advent","Violet","violet"],"2026-12-24":["24 December","Advent","Violet","violet"],"2026-12-25":["Christmas Day — Solemnity","Christmas Season","White / Gold","white"],"2026-12-26":["Saint Stephen, the First Martyr","Christmas Season","Red","red"],"2026-12-27":["The Holy Family","Christmas Season","White","white"],"2026-12-28":["The Holy Innocents, Martyrs","Christmas Season","Red","red"],"2026-12-29":["5th day within the Octave of Christmas","Christmas Season","White","white"],"2026-12-30":["6th day within the Octave of Christmas","Christmas Season","White","white"],"2026-12-31":["7th day within the Octave of Christmas","Christmas Season","White","white"],"2027-01-01":["Mary, the Holy Mother of God — Solemnity","Christmas Season","White","white"],"2027-01-02":["Saints Basil the Great and Gregory Nazianzen, Bishops, Doctors","Christmas Season","White","white"],"2027-01-03":["The Epiphany of the Lord — Solemnity","Christmas Season","White","white"],"2027-01-04":["Monday after Epiphany Sunday","Christmas Season","White","white"],"2027-01-05":["Tuesday after Epiphany Sunday","Christmas Season","White","white"],"2027-01-06":["Wednesday after Epiphany Sunday","Christmas Season","White","white"],"2027-01-07":["Thursday after Epiphany Sunday","Christmas Season","White","white"],"2027-01-08":["Friday after Epiphany Sunday","Christmas Season","White","white"],"2027-01-09":["Saturday after Epiphany Sunday","Christmas Season","White","white"],"2027-01-10":["The Baptism of the Lord — Feast","Christmas Season","White","white"],"2027-01-11":["Monday of week 1 in Ordinary Time","Ordinary Time","Green","green"],"2027-01-12":["Tuesday of week 1 in Ordinary Time","Ordinary Time","Green","green"],"2027-01-13":["Wednesday of week 1 in Ordinary Time — or Saint Hilary","Ordinary Time","Green","green"],"2027-01-14":["Thursday of week 1 in Ordinary Time","Ordinary Time","Green","green"],"2027-01-15":["Friday of week 1 in Ordinary Time","Ordinary Time","Green","green"],"2027-01-16":["Saturday of week 1 in Ordinary Time — or Saturday memorial of the Blessed Virgin Mary","Ordinary Time","Green","green"],"2027-01-17":["2nd Sunday in Ordinary Time","Ordinary Time","Green","green"],"2027-01-18":["Monday of week 2 in Ordinary Time","Ordinary Time","Green","green"],"2027-01-19":["Tuesday of week 2 in Ordinary Time — or Saint Fabian, Pope, Martyr — or Saint Sebastian, Martyr","Ordinary Time","Green","green"],"2027-01-20":["Blessed Cyprian Michael Iwene Tansi, Priest — Feast","Ordinary Time","White","white"],"2027-01-21":["Saint Agnes, Virgin, Martyr","Ordinary Time","Red","red"],"2027-01-22":["Friday of week 2 in Ordinary Time — or Saint Vincent","Ordinary Time","Green","green"],"2027-01-23":["Saturday of week 2 in Ordinary Time — or Saturday memorial of the Blessed Virgin Mary","Ordinary Time","Green","green"],"2027-01-24":["3rd Sunday in Ordinary Time — Sunday of the Word of God","Ordinary Time","Green","green"],"2027-01-25":["The Conversion of Saint Paul, Apostle — Feast","Ordinary Time","White","white"],"2027-01-26":["Saints Timothy and Titus, Bishops","Ordinary Time","White","white"],"2027-01-27":["Wednesday of week 3 in Ordinary Time — or Saint Angela Merici, Virgin","Ordinary Time","Green","green"],"2027-01-28":["Saint Thomas Aquinas, Priest, Doctor","Ordinary Time","White","white"],"2027-01-29":["Friday of week 3 in Ordinary Time","Ordinary Time","Green","green"],"2027-01-30":["Saturday of week 3 in Ordinary Time — or Saturday memorial of the Blessed Virgin Mary","Ordinary Time","Green","green"],"2027-01-31":["4th Sunday in Ordinary Time","Ordinary Time","Green","green"]};

function getTodayLagos() {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Africa/Lagos",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(new Date());
}

function formatCalendarDate(dateKey) {
    return new Date(dateKey + "T12:00:00").toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

function openCalendarInfo(dateKey) {
    if (!calendarModal) return;

    const data = calendarCelebrations[dateKey] || [
        "Daily celebration",
        "Liturgical information not yet listed",
        "Green",
        "green"
    ];

    calendarInfoDate.textContent = formatCalendarDate(dateKey);
    calendarInfoCelebration.textContent = data[0];
    calendarInfoSeason.textContent = data[1];
    calendarInfoColor.textContent = data[2];

    if (calendarColorSwatch) {
        calendarColorSwatch.className = "liturgical-color-swatch " + data[3];
    }

    if (calendarMassLink) {
        calendarMassLink.href = "mass.html?date=" + dateKey;
    }

    calendarModal.classList.add("is-open");
    calendarModal.setAttribute("aria-hidden", "false");
}

function closeCalendarInfo() {
    if (!calendarModal) return;
    calendarModal.classList.remove("is-open");
    calendarModal.setAttribute("aria-hidden", "true");
}

if (calendarModalCancel) {
    calendarModalCancel.addEventListener("click", closeCalendarInfo);
}

if (calendarModalClose) {
    calendarModalClose.addEventListener("click", closeCalendarInfo);
}

if (calendarModal) {
    calendarModal.addEventListener("click", function(event) {
        if (
            event.target === calendarModal ||
            event.target.classList.contains("calendar-modal-backdrop")
        ) {
            closeCalendarInfo();
        }
    });
}

if (calendarGrid) {

    let displayYear = 2026;
    let displayMonth = 11;

    const monthNames = [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];

    function renderCalendar() {

        calendarGrid.innerHTML = "";

        const firstDay = new Date(displayYear, displayMonth, 1).getDay();
        const daysInMonth = new Date(displayYear, displayMonth + 1, 0).getDate();

        [
            "SUN", "MON", "TUE", "WED",
            "THU", "FRI", "SAT"
        ].forEach(function(day) {

            const heading = document.createElement("div");
            heading.className = "calendar-day-name";
            heading.textContent = day;
            calendarGrid.appendChild(heading);

        });

        for (let i = 0; i < firstDay; i++) {
            const emptyDay = document.createElement("div");
            emptyDay.className = "calendar-day empty";
            calendarGrid.appendChild(emptyDay);
        }

        const today = getTodayLagos();

        for (let day = 1; day <= daysInMonth; day++) {

            const dateLink = document.createElement("a");

            const monthNumber = String(displayMonth + 1).padStart(2, "0");
            const dayNumber = String(day).padStart(2, "0");
            const dateKey =
                displayYear + "-" +
                monthNumber + "-" +
                dayNumber;

            const data = calendarCelebrations[dateKey];

            dateLink.href = "mass.html?date=" + dateKey;
            dateLink.className = "calendar-day";

            if (data) {
                dateLink.classList.add("color-" + data[3]);
            }

            if (
                displayYear === 2026 &&
                displayMonth === 11 &&
                [20, 25, 26, 27, 28].includes(day)
            ) {
                dateLink.classList.add("feast");
            }

            if (dateKey === today) {
                dateLink.classList.add("today");
            }

            const date = new Date(displayYear, displayMonth, day);

            const weekday = date.toLocaleDateString(
                "en-GB",
                { weekday: "long" }
            );

            const celebration = data ? data[0] : "";

            dateLink.innerHTML =
                (dateKey === today
                    ? "<span class=\"current-date-star\">★</span>"
                    : "") +
                "<span>" + day + "</span>" +
                "<small class=\"calendar-weekday-text\">" +
                weekday +
                "</small>" +
                "<small class=\"calendar-celebration\">" +
                celebration +
                "</small>";

            dateLink.addEventListener("click", function(event) {
                event.preventDefault();
                openCalendarInfo(dateKey);
            });

            calendarGrid.appendChild(dateLink);
        }

        if (calendarHeading) {
            calendarHeading.textContent =
                monthNames[displayMonth] +
                " " +
                displayYear;
        }
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", function() {
            displayMonth--;
            if (displayMonth < 0) {
                displayMonth = 11;
                displayYear--;
            }
            renderCalendar();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", function() {
            displayMonth++;
            if (displayMonth > 11) {
                displayMonth = 0;
                displayYear++;
            }
            renderCalendar();
        });
    }

    renderCalendar();

    const todayKey = getTodayLagos();

    if (calendarCelebrations[todayKey]) {
        openCalendarInfo(todayKey);
    }
}


/* =========================================
   DAILY REFLECTIONS
========================================= */

const reflectionText =
    document.querySelector("#reflectionText");

if (reflectionText) {

    const dateToDisplay =
        getSelectedMassDate();

    const year =
        dateToDisplay.getFullYear();

    const month =
        String(dateToDisplay.getMonth() + 1)
            .padStart(2, "0");

    const day =
        String(dateToDisplay.getDate())
            .padStart(2, "0");

    const dateKey =
        year + "-" + month + "-" + day;


    const reflections = {

        "2026-12-15":
            "God calls us to turn back to Him with sincere hearts. What matters is not only what we say, but whether our lives show that we are willing to follow His will.",

        "2026-12-16":
            "Advent reminds us to recognize the ways God is already working in our lives. May we open our hearts to His presence and trust His promises.",

        "2026-12-17":
            "God prepares the way for Christ through generations of faith. We are also part of that story whenever we choose to live with faith, hope and love.",

        "2026-12-18":
            "Joseph teaches us the beauty of trusting God even when His plans are difficult to understand. Faith sometimes means taking the next step with courage.",

        "2026-12-19":
            "God hears the prayers of His people. As Christmas approaches, let us bring our hopes to Him and remain patient, faithful and trusting.",

        "2026-12-20":
            "The Fourth Sunday of Advent invites us to prepare our hearts for the coming of Christ. Like Mary and Joseph, we are called to welcome God's plan with faith.",

        "2026-12-21":
            "Mary's joyful visit to Elizabeth reminds us that God's presence brings joy. May we carry that joy to the people we meet today.",

        "2026-12-22":
            "Mary praises God for His faithfulness and mercy. Her prayer teaches us to recognize God's goodness and give Him thanks.",

        "2026-12-23":
            "As Christmas draws near, the Church calls us to prepare the way for the Lord. Let us remove anything that keeps our hearts from God.",

        "2026-12-24":
            "On this final day of Advent, we wait with hope for the birth of Christ. May our hearts be ready to receive Him with faith and joy.",

        "2026-12-25":
            "Today we celebrate the birth of Jesus Christ. May the light of Christ fill our hearts and inspire us to share His love with others.",

        "2026-12-26":
            "Saint Stephen reminds us that following Christ requires courage and faithfulness. May we remain faithful to the Gospel in our daily lives.",

        "2026-12-27":
            "The Holy Family teaches us that faith grows through love, patience and responsibility. May our families become places where God's love is lived.",

        "2026-12-28":
            "The witness of the Holy Innocents reminds us to value and protect every human life. May Christ's peace guide our hearts toward compassion.",

        "2026-12-29":
            "Following Christ means allowing His love to shape the way we live. May our actions today reflect the light of God's love.",

        "2026-12-30":
            "As the year comes to an end, we are invited to remain faithful to Christ. Let us look back with gratitude and forward with hope.",

        "2026-12-31":
            "The final day of the year is an opportunity to thank God for His presence throughout the year. May the coming year bring us closer to Him."

    };


    reflectionText.textContent =
        reflections[dateKey] ||
        "Take a moment today to listen to God's Word, reflect on His presence, and consider how you can live your faith with greater love.";

}

/* FINAL CURRENT-DATE STAR: use a real element instead of a pseudo-element */
