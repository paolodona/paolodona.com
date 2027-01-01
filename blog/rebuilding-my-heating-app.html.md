# I rebuilt my heating app in a day and a half

- URL: https://paolodona.com/blog/rebuilding-my-heating-app.html
- Published: 15th December 2026 (2026-12-15)
- Updated: 2027-01-01
- Summary: My Fantini Cosmi heating app was slow and never told me when something was wrong. So I reverse engineered it, worked out how it talks to the server, and built my own with push notifications and anomaly detection.
- Preview image: https://paolodona.com/img/og/rebuilding-my-heating-app.jpg

My house in Italy has a Fantini Cosmi heating system: two gateways, 13 rooms, and a collection of thermostats, radiator valves and relays. The hardware does its job. The app that controls it, IntelliClima Plus, was driving me mad.

So one Saturday afternoon in December I started building my own. By Sunday evening I was using it to run the house.

## What was wrong

- **It was slow.** A spinner on every room screen, and editing a weekly schedule meant waiting at almost every step.
- **It never told me anything.** A flat battery or a thermostat that had dropped off the radio stayed invisible until I went looking, or until a room was cold.
- **No intelligence.** It had all the readings, but it did nothing to spot an open window, a stuck valve or a room at risk of mould.
- **It exposed the wiring.** I had to remember which gateway a room was on. I think in rooms, not gateways.

<div class="phones phones--two gallery">
	<a href="/img/blog/heating-app/house.png" data-lightbox><img src="/img/blog/heating-app/house.png" alt="Home screen of the new app: a single list of rooms with temperature, humidity and heating status"></a>
	<a href="/img/blog/heating-app/room.png" data-lightbox><img src="/img/blog/heating-app/room.png" alt="A room screen with the current temperature, two alerts, mode buttons, boost, pause and today's schedule"></a>
</div>

*The screenshots here come from the app's demo mode, with made-up data and problems.*

## Reverse engineering the app

There is no public API, so I started with the Android app itself. It turned out to be a web app in a native wrapper (Cordova and AngularJS), which means that once you unpack it, the logic is sitting there in readable JavaScript.

I worked with Claude Code to go through it and write down how login works, which calls read the state of the house, and how commands are built. A command is just ten hexadecimal characters. "Set this zone to 21.5 degrees" looks like this:

```
0C 15 05 0 0 3 0
│  │  │    │ └ zone 3
│  │  │    └── season (0 = winter)
│  │  └─────── 5 tenths
│  └────────── 21 degrees
└───────────── set temperature
```

## Checking it against the real house

Reading code only gets you a theory. To test it, I changed things in the official app while a small script watched what changed on the server. Then I sent my own commands, one room at a time, reading the result back and restoring the original setting afterwards.

The cloud reflected each of my commands within about two seconds. The slowness I had been putting up with was mostly in the app.

It also turned up a real fault. The gym thermostat had lost radio contact. The official app did record it, as an alarm against "Actuator 8" on a screen I had no reason to open.

## Building it overnight

Before writing any code we wrote a spec: my list of complaints, and what the app should do about each one. I also clicked through a mock-up until it felt right.

Then, on Saturday night, I let Claude Code build it unattended while I slept. To keep it well away from my boiler, it first built a simulator of the Fantini cloud, with fake gateways, a thermal model of the rooms and faults it could inject. Everything was developed and tested against that.

In the morning there was a working app, over a thousand passing tests, and an honest report listing what had not been proven on real hardware, including one end-to-end test that had failed. On Sunday I connected it to the real system, fixed what I found, and deployed it to my own server.

## The trick: decoupling the app from Fantini

The biggest change is architectural. My app never talks to Fantini. It talks to my server, and my server talks to Fantini in the background. That one step made three things possible.

- **It is lightning fast.** The server polls the Fantini cloud continuously, more often when someone is looking and less often overnight, and caches the answers heavily. The phone keeps its own copy too, so a screen never waits on Fantini. Commands are queued, sent and confirmed behind the scenes.
- **It remembers everything.** Temperatures, humidity, settings and heating activity are logged over time, so I can see exactly what happened in a room and when.
- **It can apply data science to behaviour.** With that history, the server can ask questions about how a room behaves rather than what it reads right now. Is it losing heat while the heating is on? Is a valve doing what it was told? Has it been cold and damp for days? None of that was possible with the original app.

## What it does now

It is a web app that installs on the phone like any other. The heating hardware is untouched.

- **One list of rooms**, with no mention of gateways.
- **One-tap boost and pause**, and a schedule editor that saves in the background.
- **Push notifications** only for things I can act on.
- **Anomaly detection**: low batteries, lost radio contact, a gateway offline, a valve that is stuck or leaking, a room that cannot reach its target, an open window while the heating is on.
- **Mould risk** from temperature and humidity history, with a suggested change to the schedule.

<div class="phones gallery">
	<a href="/img/blog/heating-app/alerts.png" data-lightbox><img src="/img/blog/heating-app/alerts.png" alt="Alerts screen: gateway offline, stuck valve, low batteries, open window and mould risk"></a>
	<a href="/img/blog/heating-app/schedule.png" data-lightbox><img src="/img/blog/heating-app/schedule.png" alt="Schedule editor with comfort periods for one room"></a>
	<a href="/img/blog/heating-app/insights.png" data-lightbox><img src="/img/blog/heating-app/insights.png" alt="Insights screen with a schedule suggestion and mould risk by room"></a>
</div>

## What this changes

A few years ago this would have been a project of weeks or months, and for one household I would never have started it. I would have kept grumbling at the spinner.

My part was knowing what annoyed me, deciding how it should work, and checking it against the real house. Claude Code did the typing. That division of labour makes a lot of software worth building that was not before, including software for an audience of one.

If there is an app you put up with every day, it may be a weekend's work to replace it.
