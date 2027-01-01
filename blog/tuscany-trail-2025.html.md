# Tuscany Trail 2025: two old bulls and a buck

- URL: https://paolodona.com/blog/tuscany-trail-2025.html
- Published: 22nd December 2026 (2026-12-22)
- Updated: 2027-01-01
- Summary: Three friends, four days and 458 km of gravel across Tuscany. Here is the adventure video, and how I used AI to turn 494 photos and clips into a 22-minute film.
- Preview image: https://paolodona.com/img/og/tuscany-trail-2025.jpg

Three friends, four days, 458 km of gravel and 6,670 metres of climbing: that was our [Tuscany Trail](https://tuscanytrail.it/) 2025, or, as I titled the video, "Two Old Bulls and a Buck".

We set off from Venturina Terme, on the Tyrrhenian coast, and rode through Val d'Orcia, Pienza, Siena, San Gimignano and Volterra. Along the way we got brutal climbs, a river crossing, rainstorms and plenty of banter.

I put it all together in a video. No narration and no script, just bikepacking, big views and good company.

<div class="video">
	<iframe src="https://www.youtube-nocookie.com/embed/541oYdhWLYM" title="Tuscany Trail 2025: 458 km of Gravel, Climbs &amp; Brotherhood" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

[Watch it on YouTube](https://youtu.be/541oYdhWLYM)

## How I made it

I also used this trip as an excuse to push AI somewhere well outside coding. I had a messy heap of raw holiday footage from the three of us (GoPro clips, phone videos, HoverAir drone shots) and no appetite for scrubbing through hours of it in a timeline editor. So I used Grok Bot as my assistant editor and production pipeline, and **I stayed in the director's chair**.

First, the mess. It took in **494 photos and clips**, matched their timestamps against my Strava GPX track, filtered out anything that wasn't part of the trip, and transcribed the audio, so we could find the best banter without watching everything from scratch. Then it built me a small screening tool in the browser, where I tagged every item as Must-Have, Good or Discard and highlighted the lines of dialogue I wanted to keep.

## Eight cuts later

The real breakthrough was treating the edit like a spec that you iterate on, rather than a string of one-off guesses. After each preview I gave blunt, timestamped feedback: this drags, that joke is trimmed too tight, this is how the distance counter and elevation profiles should look, that track doesn't fit the mood.

Every preference worth keeping went into a living **"Director's Bible"**. Around it, Grok Bot built an `ffmpeg` pipeline that assembled the film, complete with stage cards, rider profiles and a stack of photos on a wooden desk at the end of each day. Before every render it ran automated checks to enforce my cut list, catch regressions and verify loudness and framing.

It took eight iterations to get from a rough first assembly to the final 1080p cut.

## Taste is still your job

AI didn't replace taste or humour, or knowing which moments mattered to the three of us. What it did was remove the tedious friction between having an idea and seeing it on screen. If you mostly use AI for code or writing, try directing a whole film with it. It was a lot of fun, and a good reminder of how far these agentic tools can stretch into creative work.
