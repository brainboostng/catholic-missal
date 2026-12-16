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
            "7th Day within the Octave of Christmas"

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

        "2026-12-15": {

            first:
                "Zephaniah 3:1–2, 9–13",

            psalm:
                "Psalm 34",

            gospel:
                "Matthew 21:28–32"

        },


        "2026-12-16": {

            first:
                "Isaiah 45:6–8, 18, 21–25",

            psalm:
                "Psalm 85",

            gospel:
                "Luke 7:18–23"

        },


        "2026-12-17": {

            first:
                "Genesis 49:2, 8–10",

            psalm:
                "Psalm 72",

            gospel:
                "Matthew 1:1–17"

        },


        "2026-12-18": {

            first:
                "Jeremiah 23:5–8",

            psalm:
                "Psalm 72",

            gospel:
                "Matthew 1:18–24"

        },


        "2026-12-19": {

            first:
                "Judges 13:2–7, 24–25",

            psalm:
                "Psalm 71",

            gospel:
                "Luke 1:5–25"

        },


        "2026-12-20": {

            first:
                "Isaiah 7:10–14",

            psalm:
                "Psalm 24",

            second:
                "Romans 1:1–7",

            gospel:
                "Matthew 1:18–24"

        },


        "2026-12-21": {

            first:
                "Song of Songs 2:8–14",

            psalm:
                "Psalm 33",

            gospel:
                "Luke 1:39–45"

        },


        "2026-12-22": {

            first:
                "1 Samuel 1:24–28",

            psalm:
                "1 Samuel 2:1, 4–8",

            gospel:
                "Luke 1:46–56"

        },


        "2026-12-23": {

            first:
                "Malachi 3:1–4, 23–24",

            psalm:
                "Psalm 25",

            gospel:
                "Luke 1:57–66"

        },


        "2026-12-24": {

            first:
                "2 Samuel 7:1–5, 8–12, 14, 16",

            psalm:
                "Psalm 89",

            gospel:
                "Luke 1:67–79"

        },


        "2026-12-25": {

            first:
                "Isaiah 52:7–10",

            psalm:
                "Psalm 98",

            second:
                "Hebrews 1:1–6",

            gospel:
                "John 1:1–18"

        },


        "2026-12-26": {

            first:
                "Acts 6:8–10; 7:54–59",

            psalm:
                "Psalm 31",

            gospel:
                "Matthew 10:17–22"

        },


        "2026-12-27": {

            first:
                "Sirach 3:2–6, 12–14",

            psalm:
                "Psalm 128",

            second:
                "Colossians 3:12–21",

            gospel:
                "Matthew 2:13–15, 19–23"

        },


        "2026-12-28": {

            first:
                "1 John 1:5—2:2",

            psalm:
                "Psalm 124",

            gospel:
                "Matthew 2:13–18"

        },


        "2026-12-29": {

            first:
                "1 John 2:3–11",

            psalm:
                "Psalm 96",

            gospel:
                "Luke 2:22–35"

        },


        "2026-12-30": {

            first:
                "1 John 2:12–17",

            psalm:
                "Psalm 96",

            gospel:
                "Luke 2:36–40"

        },


        "2026-12-31": {

            first:
                "1 John 2:18–21",

            psalm:
                "Psalm 96",

            gospel:
                "John 1:1–18"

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
   DECEMBER 2026 CALENDAR
========================================= */

const calendarGrid =
    document.querySelector("#calendarGrid");

if (calendarGrid) {

    const year = 2026;
    const month = 11;

    const firstDay =
        new Date(year, month, 1).getDay();

    const daysInMonth =
        new Date(year, month + 1, 0).getDate();


    const dayNames = [
        "SUN",
        "MON",
        "TUE",
        "WED",
        "THU",
        "FRI",
        "SAT"
    ];


    /* DAY HEADINGS */

    dayNames.forEach(function(day) {

        const heading =
            document.createElement("div");

        heading.className =
            "calendar-day-name";

        heading.textContent =
            day;

        calendarGrid.appendChild(heading);

    });


    /* EMPTY DAYS */

    for (
        let i = 0;
        i < firstDay;
        i++
    ) {

        const emptyDay =
            document.createElement("div");

        emptyDay.className =
            "calendar-day empty";

        calendarGrid.appendChild(emptyDay);

    }


    /* CALENDAR DATES */

    for (
        let day = 1;
        day <= daysInMonth;
        day++
    ) {

        const dateLink =
            document.createElement("a");

        const dayNumber =
            String(day).padStart(2, "0");


        dateLink.href =
            "mass.html?date=2026-12-" +
            dayNumber;

        dateLink.className =
            "calendar-day";
if (
    day === 20 ||
    day === 25 ||
    day === 26 ||
    day === 27 ||
    day === 28
) {
    dateLink.classList.add("feast");
}
const today = new Date();

if (
    today.getFullYear() === year &&
    today.getMonth() === month &&
    today.getDate() === day
) {
    dateLink.classList.add("today");
}


        const date =
            new Date(year, month, day);


        dateLink.innerHTML =
            "<span>" +
            day +
            "</span>" +

            "<small>" +
            date.toLocaleDateString(
                "en-GB",
                {
                    weekday: "long"
                }
            ) +
            "</small>";


        calendarGrid.appendChild(
            dateLink
        );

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