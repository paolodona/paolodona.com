#!/usr/bin/env node
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import matter from 'gray-matter';
import { marked } from 'marked';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const postsDir = join(root, 'posts');
const blogDir = join(root, 'blog');
const blogIndex = join(root, 'blog.html');

const SITE_URL = 'https://paolodona.com';
const SITE_AUTHOR = 'Paolo Donà';
const SITE_IMAGE = `${SITE_URL}/img/paolodona.png`;
const SITE_OG_IMAGE = `${SITE_URL}/img/og.png`;

const profile = {
	name: 'Paolo Donà',
	givenName: 'Paolo',
	familyName: 'Donà',
	url: `${SITE_URL}/`,
	image: SITE_IMAGE,
	jobTitle: 'Chief Information Officer',
	worksFor: {
		name: 'Staycity Group',
		url: 'https://www.staycity.com',
		description: "Europe's leading aparthotel operator"
	},
	description: "Software engineer and startup entrepreneur turned technologist and C-level executive. Chief Information Officer at Staycity Group, Europe's leading aparthotel operator.",
	summary: "Software engineer turned executive. Chief Information Officer at Staycity Group, Europe's leading aparthotel operator. Keenly interested in AI, automation, and building small, fast-paced, world-class technical teams.",
	contacts: [
		{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/paolodona' },
		{ label: 'Work email', url: 'mailto:paolo.dona@staycity.com', value: 'paolo.dona@staycity.com' },
		{ label: 'Personal email', url: 'mailto:paolo.dona@gmail.com', value: 'paolo.dona@gmail.com' }
	],
	alternateName: 'Paolo Dona',
	locations: ['Dublin, Ireland', 'Northern Italy'],
	homeLocation: [
		{
			'@type': 'Place',
			name: 'Dublin, Ireland',
			address: { '@type': 'PostalAddress', addressLocality: 'Dublin', addressCountry: 'IE' }
		},
		{
			'@type': 'Place',
			name: 'Northern Italy',
			address: { '@type': 'PostalAddress', addressCountry: 'IT' }
		}
	],
	sameAs: [
		'https://www.linkedin.com/in/paolodona',
		'https://github.com/paolodona',
		'https://www.crunchbase.com/person/paolo-dona'
	],
	interests: ['Artificial Intelligence', 'Automation', 'Software Engineering', 'Technology Leadership', 'Digital Transformation', 'Cycling'],
	about: [
		"I am the Chief Information Officer at Staycity Group, Europe's leading aparthotel operator, where I lead technology strategy and digital transformation across our European portfolio. In my career I've built, led, and learned from technology teams across software engineering, entrepreneurship, and executive leadership.",
		"I'm especially energised by AI and automation right now: how they reshape what a small team can ship, and how to apply them pragmatically to real business problems rather than as a fashion. My happy place is creating and leading small, fast-paced, world-class technical teams.",
		"My background blends deep technical expertise with commercial acumen. I'm as comfortable in the boardroom of a €500M-a-year company as I am in detailed technical discussions with engineers.",
		"Outside of work I'm a keen cyclist across road, gravel, and MTB, and I divide my time between Ireland and Northern Italy."
	]
};

const workHistory = [
	{
		organization: 'Staycity Group',
		url: 'https://www.staycity.com',
		roles: [{ title: 'Chief Information Officer', startDate: '2019-07', endDate: 'present' }],
		summary: 'Responsible for technology vision and strategy across the group, and for the full technology stack: IT, web and mobile apps, data warehouse and BI, security, AI, third-party development, and the IT team, vendors and system integrators.'
	},
	{
		organization: 'Homestay.com',
		url: 'https://www.homestay.com',
		roles: [
			{ title: 'Managing Director', startDate: '2017-06', endDate: '2019-06' },
			{ title: 'CTO & Director', startDate: '2012-01', endDate: '2017-05' }
		],
		summary: 'Co-founded the global homestay marketplace after NiftySchool was acquired by Irish investors. Built the product, engineering, data, and multi-currency payments infrastructure from day one, grew the team to around 30, then stepped up as Managing Director to restructure the company and lead it to break-even.'
	},
	{
		organization: 'NiftySchool.com',
		roles: [{ title: 'Founder, Director & CTO', startDate: '2009-05', endDate: '2012-05' }],
		summary: 'Founded and ran a SaaS platform for language schools. Grew it from a London pilot to 100+ schools across three continents; acquired by Homestay Technologies in May 2012.'
	},
	{
		organization: 'Mobile Interactive Group',
		roles: [
			{ title: 'Product Manager', startDate: '2009-06', endDate: '2011-06' },
			{ title: 'Lead Developer', startDate: '2008-07', endDate: '2009-06' }
		],
		summary: 'Joined as a senior Ruby on Rails developer on large-scale mobile platforms, then moved into product to define and run SMS content distribution and multi-channel marketing platforms used by O2, Vodafone, Three, Sky, Virgin Media and ITV.'
	},
	{
		organization: 'SeeSaw srl',
		location: 'Verona, Italy',
		roles: [{ title: 'Founder & Lead Developer', startDate: '2006-09', endDate: '2008-09' }],
		summary: 'Co-founded and ran a boutique software consultancy serving small and medium-sized customers across Italy, including work for impresa.gov.it and Q8 Petroleum. Also ran the first commercial Ruby on Rails courses in Italy.'
	},
	{
		organization: 'Earlier roles',
		roles: [{ title: 'Software developer / analyst', startDate: '2000', endDate: '2006' }],
		summary: 'Software developer and analyst roles at Archeometra and Supernet S.p.A., working across Java/J2EE, Liferay portals, and Ruby on Rails.'
	}
];

const education = [
	{ institution: 'University of Padua', credential: "Master's degree in Computer Engineering", year: '2000' },
	{ institution: 'Istituto Tecnico Industriale, Belluno', credential: 'Technical diploma in Electronics and Telecommunications', year: '1996' }
];

const appearances = [
	{
		name: 'Under one roof: unifying the guest experience',
		kind: 'Talk',
		event: 'Stripe Sessions 2026',
		date: '2026-04-30',
		location: 'San Francisco',
		url: 'https://stripe.com/sessions/2026/under-one-roof-unifying',
		notesUrl: `${SITE_URL}/blog/stripe-sessions-2026.html`,
		summary: 'Talk at Stripe Sessions 2026 in San Francisco on unifying Staycity Group payments across booking, check-in, and on-property spending.'
	},
	{
		name: 'From pilot to production at scale',
		kind: 'Podcast',
		event: 'AI Lobby Talk',
		date: '2025-12-19',
		url: 'https://d3x.ai/podcast/paolo-staycity',
		notesUrl: `${SITE_URL}/blog/ai-lobby-talk.html`,
		summary: 'First episode of AI Lobby Talk, recorded with Jason Noronha at the Wilde aparthotel in Vienna, on moving AI at Staycity Group from pilots into production.'
	}
];

function decodeHtml(value) {
	return String(value)
		.replace(/&amp;/g, '&')
		.replace(/&rsquo;/g, '’')
		.replace(/&lsquo;/g, '‘')
		.replace(/&mdash;/g, '—')
		.replace(/&ndash;/g, '–')
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'");
}

function stripTags(value) {
	return decodeHtml(String(value).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/\s+([.,;:!?])/g, '$1').trim());
}

function readBooksFromPage() {
	const html = readFileSync(join(root, 'bookshelf.html'), 'utf8');
	const books = [];
	const re = /<a href="([^"]+)"[^>]*title="([^"]+)">\s*<img src="([^"]+)"/g;
	let match;
	while ((match = re.exec(html))) {
		const label = decodeHtml(match[2]);
		const splitAt = label.lastIndexOf(' — ');
		const title = splitAt === -1 ? label : label.slice(0, splitAt);
		const author = splitAt === -1 ? '' : label.slice(splitAt + 3);
		const imagePath = match[3].startsWith('/') ? match[3] : `/${match[3]}`;
		books.push({ title, author, url: match[1], image: `${SITE_URL}${imagePath}` });
	}
	return books;
}

function readProjectsFromPage() {
	const html = readFileSync(join(root, 'side-projects.html'), 'utf8');
	const projects = [];
	const re = /<li class="entry">[\s\S]*?<h2 class="entry__title"><a href="([^"]+)"[^>]*>([^<]+)<\/a><\/h2>[\s\S]*?<p class="entry__summary">([\s\S]*?)<\/p>/g;
	let match;
	while ((match = re.exec(html))) {
		const block = match[0] + html.slice(match.index + match[0].length, match.index + match[0].length + 400);
		const external = [...block.matchAll(/href="(https?:\/\/[^"]+)"/g)].map(item => item[1]);
		projects.push({
			name: decodeHtml(match[2]),
			url: external[0] || match[1],
			summary: stripTags(match[3])
		});
	}
	return projects;
}

function jsonLdNames(html, typeName) {
	const names = [];
	const re = new RegExp(`"@type": "${typeName}"[\\s\\S]*?"name": "([^"]+)"`, 'g');
	let match;
	while ((match = re.exec(html))) names.push(match[1]);
	return names;
}

function assertSameList(label, visible, structured) {
	const left = visible.join(' | ');
	const right = structured.join(' | ');
	if (left !== right) {
		throw new Error(`${label} lists disagree.\nVisible: ${left}\nStructured data: ${right}`);
	}
}

const books = readBooksFromPage();
const sideProjects = readProjectsFromPage();
assertSameList('Bookshelf', books.map(book => book.title), jsonLdNames(readFileSync(join(root, 'bookshelf.html'), 'utf8'), 'Book'));
{
	const html = readFileSync(join(root, 'side-projects.html'), 'utf8');
	const structured = [];
	const re = /"@type": "(?:CreativeWork|SoftwareApplication)"[\s\S]*?"name": "([^"]+)"/g;
	let match;
	while ((match = re.exec(html))) structured.push(match[1]);
	assertSameList('Side projects', sideProjects.map(project => project.name), structured);
}

const STATIC_PAGES = [
	{
		path: '/',
		markdownPath: '/index.html.md',
		title: 'About',
		summary: 'Bio, current role, interests, and contact links.',
		markdown: () => `# Paolo Donà

${profile.summary}

${profile.about.join('\n\n')}

Paolo Donà is also written Paolo Dona. He lives between Dublin, Ireland, and Northern Italy.

## Speaking and interviews

${appearances.map(item => `- [${item.name}](${item.url}): ${item.summary}${item.notesUrl ? ` Notes: ${item.notesUrl}` : ''}`).join('\n')}

## Contact

${profile.contacts.map(c => `- ${c.label}: ${c.value || c.url}`).join('\n')}
`
	},
	{
		path: '/work.html',
		markdownPath: '/work.html.md',
		title: 'Work',
		summary: 'Career history across software engineering, startups, and C-level technology leadership.',
		markdown: () => `# Work

A short history of the companies and roles Paolo Donà has been part of.

${workHistory.map(item => `## ${item.organization}

${item.roles.map(role => `- ${role.title}: ${role.startDate} to ${role.endDate}`).join('\n')}
${item.url ? `- URL: ${item.url}\n` : ''}${item.location ? `- Location: ${item.location}\n` : ''}
${item.summary}`).join('\n\n')}

## Education

${education.map(item => `- ${item.institution}: ${item.credential}, ${item.year}`).join('\n')}

## Speaking and interviews

${appearances.map(item => `- [${item.name}](${item.url}): ${item.summary}${item.notesUrl ? ` Notes: ${item.notesUrl}` : ''}`).join('\n')}
`
	},
	{
		path: '/side-projects.html',
		markdownPath: '/side-projects.html.md',
		title: 'Side Projects',
		summary: 'Whatevernote, ZibZib, Soft Hands, and other projects built outside the day job.',
		markdown: () => `# Side Projects

Things Paolo Donà has built outside the day job.

${sideProjects.map(project => `## ${project.name}

- URL: ${project.url}
- Summary: ${project.summary}`).join('\n\n')}
`
	},
	{
		path: '/bookshelf.html',
		markdownPath: '/bookshelf.html.md',
		title: 'Bookshelf',
		summary: 'Books Paolo Donà is reading or has read and enjoyed.',
		markdown: () => `# Bookshelf

A selection of books Paolo Donà is reading or has read and enjoyed.

${books.map(book => `- [${book.title}](${book.url}) by ${book.author}`).join('\n')}
`
	},
	{
		path: '/blog.html',
		markdownPath: '/blog.html.md',
		title: 'Blog',
		summary: 'Notes and writing on technology, leadership, AI, and life.',
		markdown: () => `# Blog

Occasional notes by Paolo Donà on technology, leadership, AI, and life.

${posts.map(p => `- [${p.title}](${SITE_URL}/blog/${p.slug}.html): ${p.summary}`).join('\n')}
`
	}
];

if (!existsSync(blogDir)) mkdirSync(blogDir, { recursive: true });

const navHtml = `
		<nav class="site-nav" aria-label="Primary">
			<a href="/">About</a>
			<a href="/work.html">Work</a>
			<a href="/side-projects.html">Side Projects</a>
			<a href="/bookshelf.html">Bookshelf</a>
			<a href="/blog.html">Blog</a>
		</nav>`;

const footerHtml = `
		<footer class="site-footer">
			<span>&copy; 2027 Paolo Don&agrave;</span>
			<span><a href="https://www.linkedin.com/in/paolodona">LinkedIn</a> &middot; <a href="/feed.xml">RSS</a> &middot; <a href="mailto:paolo.dona@gmail.com">Email</a></span>
		</footer>`;

function formatHumanDate(iso) {
	const d = new Date(`${iso}T00:00:00Z`);
	const day = d.getUTCDate();
	const j = day % 10, k = day % 100;
	const suffix = (k >= 11 && k <= 13) ? 'th' : (j === 1 ? 'st' : j === 2 ? 'nd' : j === 3 ? 'rd' : 'th');
	const month = d.toLocaleString('en-GB', { month: 'long', timeZone: 'UTC' });
	return `${day}${suffix} ${month} ${d.getUTCFullYear()}`;
}

const xmlEscape = (s) => String(s)
	.replace(/&/g, '&amp;')
	.replace(/</g, '&lt;')
	.replace(/>/g, '&gt;')
	.replace(/"/g, '&quot;')
	.replace(/'/g, '&apos;');

const attrEscape = (s) => String(s).replace(/"/g, '&quot;');

function imageSize(filePath) {
	const buf = readFileSync(filePath);
	if (buf.length >= 24 && buf[0] === 0x89 && buf[1] === 0x50) {
		return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
	}
	if (buf[0] === 0xff && buf[1] === 0xd8) {
		let offset = 2;
		while (offset < buf.length - 8) {
			if (buf[offset] !== 0xff) { offset += 1; continue; }
			const marker = buf[offset + 1];
			if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
				return { height: buf.readUInt16BE(offset + 5), width: buf.readUInt16BE(offset + 7) };
			}
			if (marker === 0xd8 || marker === 0xd9) { offset += 2; continue; }
			const length = buf.readUInt16BE(offset + 2);
			offset += 2 + length;
		}
	}
	return null;
}

function enhanceImages(html) {
	let index = 0;
	return html.replace(/<img\b([^>]*?)>/g, (full, attrs) => {
		const srcMatch = attrs.match(/\ssrc="([^"]+)"/);
		if (!srcMatch) return full;
		const src = srcMatch[1];
		const rel = src.startsWith('/') ? src.slice(1) : src;
		const filePath = join(root, rel);
		let next = attrs;
		if (!/\swidth=/.test(next) && existsSync(filePath)) {
			const size = imageSize(filePath);
			if (size) next += ` width="${size.width}" height="${size.height}"`;
		}
		if (!/\sloading=/.test(next)) {
			next += index === 0 ? ' loading="eager"' : ' loading="lazy"';
		}
		if (!/\sdecoding=/.test(next)) next += ' decoding="async"';
		index += 1;
		return `<img${next}>`;
	});
}

function postNavHtml(slug) {
	const index = posts.findIndex(post => post.slug === slug);
	const newer = index > 0 ? posts[index - 1] : null;
	const older = index >= 0 && index < posts.length - 1 ? posts[index + 1] : null;
	const parts = ['<a href="/blog.html">Back to blog</a>'];
	if (newer) parts.push(`<a href="/blog/${newer.slug}.html">Newer: ${newer.title}</a>`);
	if (older) parts.push(`<a href="/blog/${older.slug}.html">Older: ${older.title}</a>`);
	return parts.join('\n\t\t\t');
}

function isoDate(value) {
	if (!value) return '';
	return value instanceof Date ? value.toISOString().slice(0, 10) : String(value);
}

function postPreview(post) {
	const rel = post.image || '/img/og.png';
	const filePath = join(root, rel.replace(/^\//, ''));
	const size = existsSync(filePath) ? imageSize(filePath) : null;
	return {
		path: rel,
		url: `${SITE_URL}${rel}`,
		width: size?.width || 1200,
		height: size?.height || 630
	};
}

function postTemplate({ title, date, updated, summary, body, slug, wordCount, image }) {
	const url = `${SITE_URL}/blog/${slug}.html`;
	const desc = attrEscape(summary || '');
	const preview = postPreview({ image });
	const modified = updated || date;
	const ld = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'BlogPosting',
				'@id': `${url}#post`,
				headline: title,
				description: summary || '',
				datePublished: date,
				dateModified: modified,
				author: { '@id': `${SITE_URL}/#paolo` },
				publisher: { '@id': `${SITE_URL}/#paolo` },
				mainEntityOfPage: { '@id': `${url}#webpage` },
				url,
				image: preview.url,
				inLanguage: 'en',
				wordCount,
				isPartOf: { '@id': `${SITE_URL}/blog.html#blog` }
			},
			{
				'@type': 'WebPage',
				'@id': `${url}#webpage`,
				url,
				name: `${title} — ${SITE_AUTHOR}`,
				isPartOf: { '@id': `${SITE_URL}/#website` },
				about: { '@id': `${url}#post` },
				primaryImageOfPage: {
					'@type': 'ImageObject',
					url: preview.url,
					width: preview.width,
					height: preview.height
				},
				inLanguage: 'en'
			},
			{
				'@type': 'BreadcrumbList',
				'@id': `${url}#breadcrumbs`,
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
					{ '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog.html` },
					{ '@type': 'ListItem', position: 3, name: title, item: url }
				]
			}
		]
	};
	return `<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>${title} — Paolo Don&agrave;</title>
	<meta name="author" content="Paolo Don&agrave;">
	<meta name="description" content="${desc}">
	<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
	<link rel="canonical" href="${url}">
	<meta property="og:type" content="article">
	<meta property="og:site_name" content="Paolo Don&agrave;">
	<meta property="og:title" content="${attrEscape(title)}">
	<meta property="og:description" content="${desc}">
	<meta property="og:url" content="${url}">
	<meta property="og:image" content="${preview.url}">
	<meta property="og:image:width" content="${preview.width}">
	<meta property="og:image:height" content="${preview.height}">
	<meta property="og:image:alt" content="${attrEscape(title)}">
	<meta property="article:author" content="Paolo Don&agrave;">
	<meta property="article:published_time" content="${date}">
	<meta property="article:modified_time" content="${modified}">
	<meta name="twitter:card" content="summary_large_image">
	<meta name="twitter:title" content="${attrEscape(title)}">
	<meta name="twitter:description" content="${desc}">
	<meta name="twitter:image" content="${preview.url}">
	<meta name="twitter:image:alt" content="${attrEscape(title)}">
	<link rel="icon" href="/img/favicon-32.png" type="image/png" sizes="32x32">
	<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
	<link rel="alternate" type="application/rss+xml" title="Paolo Don&agrave; — Blog" href="/feed.xml">
	<link rel="alternate" type="text/markdown" title="${attrEscape(title)} — Markdown" href="/blog/${slug}.html.md">
	<link rel="preload" href="/fonts/montserrat-400.woff2" as="font" type="font/woff2" crossorigin>
	<link rel="preload" href="/fonts/montserrat-700.woff2" as="font" type="font/woff2" crossorigin>
	<link rel="stylesheet" href="/css/custom.css?v=4">
	<script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
	</script>
</head>
<body>
	<main class="page">${navHtml}

		<article itemscope itemtype="https://schema.org/BlogPosting">
			<meta itemprop="author" content="Paolo Don&agrave;">
			<link itemprop="mainEntityOfPage" href="${url}">
			<h1 class="post__title" itemprop="headline">${title}</h1>
			<p class="post__date"><time datetime="${date}" itemprop="datePublished">${formatHumanDate(date)}</time></p>
			<meta itemprop="dateModified" content="${modified}">
			<meta itemprop="image" content="${preview.url}">
			<div class="post__body" itemprop="articleBody">
${body}
			</div>
		</article>
		<nav class="post-nav" aria-label="Post">
			${postNavHtml(slug)}
		</nav>
${footerHtml}
	</main>
	<script src="/js/external-links.js" defer></script>
	<script src="/js/lightbox.js" defer></script>
</body>
</html>
`;
}

const files = readdirSync(postsDir).filter(f => f.endsWith('.md'));
const posts = files.map(file => {
	const raw = readFileSync(join(postsDir, file), 'utf8');
	const { data, content } = matter(raw);
	const slug = data.slug || file.replace(/\.md$/, '');
	const date = isoDate(data.date);
	const updated = isoDate(data.updated) || date;
	const body = enhanceImages(marked.parse(content));
	const wordCount = content.split(/\s+/).filter(Boolean).length;
	return { slug, title: data.title, date, updated, image: data.image || '', summary: data.summary || '', body, markdown: content.trim(), wordCount };
});

posts.sort((a, b) => b.date.localeCompare(a.date));

for (const post of posts) {
	const html = postTemplate(post);
	writeFileSync(join(blogDir, `${post.slug}.html`), html);
	writeFileSync(join(blogDir, `${post.slug}.html.md`), `# ${post.title}

- URL: ${SITE_URL}/blog/${post.slug}.html
- Published: ${formatHumanDate(post.date)} (${post.date})
- Updated: ${post.updated}
- Summary: ${post.summary}
- Preview image: ${postPreview(post).url}

${post.markdown}
`);
	console.log(`wrote blog/${post.slug}.html`);
	console.log(`wrote blog/${post.slug}.html.md`);
}

// blog.html post list
const listHtml = posts.map(p => `			<li class="entry">
				<h2 class="entry__title"><a href="/blog/${p.slug}.html">${p.title}</a></h2>
				<p class="entry__meta">${formatHumanDate(p.date)}</p>
				<p class="entry__summary">${p.summary}</p>
			</li>`).join('\n');
const itemListHtml = posts.map((p, index) => `					{
						"@type": "ListItem",
						"position": ${index + 1},
						"url": "${SITE_URL}/blog/${p.slug}.html",
						"name": "${attrEscape(p.title)}"
					}`).join(',\n');

const indexRaw = readFileSync(blogIndex, 'utf8');
const updatedList = indexRaw.replace(
	/<!-- posts:start -->[\s\S]*?<!-- posts:end -->/,
	`<!-- posts:start -->\n${listHtml}\n\t\t<!-- posts:end -->`
);
const updated = updatedList.replace(
	/("itemListElement": \[\n)[\s\S]*?(\n\t\t\t\t\]\n\t\t\t\}\,\n\t\t\t\{\n\t\t\t\t"@type": "BreadcrumbList")/,
	`$1${itemListHtml}$2`
);
writeFileSync(blogIndex, updated);
console.log(`updated blog.html with ${posts.length} post(s)`);

const homePath = join(root, 'index.html');
const homeRaw = readFileSync(homePath, 'utf8');
const latestHtml = posts.slice(0, 3).map(p => `			<li class="entry">
				<h2 class="entry__title"><a href="/blog/${p.slug}.html">${p.title}</a></h2>
				<p class="entry__meta">${formatHumanDate(p.date)}</p>
				<p class="entry__summary">${p.summary}</p>
			</li>`).join('\n');
if (!/<!-- latest:start -->[\s\S]*?<!-- latest:end -->/.test(homeRaw)) {
	throw new Error('index.html is missing the latest-writing markers');
}
writeFileSync(homePath, homeRaw.replace(
	/<!-- latest:start -->[\s\S]*?<!-- latest:end -->/,
	`<!-- latest:start -->\n${latestHtml}\n\t\t\t<!-- latest:end -->`
));
console.log('updated index.html with the latest 3 posts');

for (const page of STATIC_PAGES) {
	writeFileSync(join(root, page.markdownPath.slice(1)), page.markdown().trim() + '\n');
	console.log(`wrote ${page.markdownPath.slice(1)}`);
}

const today = new Date().toISOString().slice(0, 10);

// Last-modified date for a source file, taken from git history so that
// sitemap/site.json only change when the content does. Falls back to today.
function gitLastmod(relPath) {
	try {
		const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', relPath], { cwd: root, encoding: 'utf8' }).trim();
		return out || today;
	} catch {
		return today;
	}
}
const pageSource = p => (p.path === '/' ? 'index.html' : p.path.slice(1));
const pageLastmod = new Map(STATIC_PAGES.map(p => [p.path, gitLastmod(pageSource(p))]));
const siteLastmod = [...pageLastmod.values(), ...posts.map(p => p.updated || p.date)].sort().pop();
const siteJson = {
	'@context': 'https://schema.org',
	'@type': 'WebSite',
	'@id': `${SITE_URL}/#website`,
	name: SITE_AUTHOR,
	url: SITE_URL,
	description: profile.summary,
	inLanguage: 'en',
	publisher: { '@id': `${SITE_URL}/#paolo` },
	dateModified: siteLastmod,
	mainEntity: {
		'@type': 'Person',
		'@id': `${SITE_URL}/#paolo`,
		...profile,
		email: profile.contacts.filter(c => c.value).map(c => c.value),
		knowsAbout: [...profile.interests.filter(i => i !== 'Cycling'), 'Hospitality Technology', 'AI Agents', 'Model Context Protocol (MCP)', 'Payments Infrastructure', 'Property Management Systems', 'Cycling'],
		subjectOf: appearances.map(item => ({
			'@type': item.kind === 'Podcast' ? 'PodcastEpisode' : 'Event',
			name: item.name,
			url: item.url,
			...(item.date ? (item.kind === 'Podcast' ? { datePublished: item.date } : { startDate: item.date }) : {}),
			...(item.location ? { location: { '@type': 'Place', name: item.location } } : {}),
			description: item.summary
		})),
		hasOccupation: {
			'@type': 'Occupation',
			name: profile.jobTitle,
			occupationLocation: { '@type': 'Country', name: 'Ireland' }
		},
		alumniOf: education.map(item => ({ '@type': 'EducationalOrganization', name: item.institution }))
	},
	pages: STATIC_PAGES.map(page => ({
		name: page.title,
		url: `${SITE_URL}${page.path}`,
		markdownUrl: `${SITE_URL}${page.markdownPath}`,
		description: page.summary
	})),
	workHistory,
	education,
	appearances,
	sideProjects,
	books,
	blogPosts: posts.map(post => ({
		title: post.title,
		url: `${SITE_URL}/blog/${post.slug}.html`,
		markdownUrl: `${SITE_URL}/blog/${post.slug}.html.md`,
		datePublished: post.date,
		dateModified: post.updated,
		summary: post.summary,
		image: postPreview(post).url,
		wordCount: post.wordCount
	})),
	feeds: {
		rss: `${SITE_URL}/feed.xml`,
		sitemap: `${SITE_URL}/sitemap.xml`,
		llms: `${SITE_URL}/llms.txt`,
		llmsFull: `${SITE_URL}/llms-full.txt`
	}
};
writeFileSync(join(root, 'site.json'), JSON.stringify(siteJson, null, 2) + '\n');
console.log('wrote site.json');

// sitemap.xml
// Only canonical HTML pages: the .md mirrors, feed, llms files and site.json
// are advertised via <link rel=alternate>, robots.txt and llms.txt instead.
const sitemapEntries = [
	...STATIC_PAGES.map(p => ({ loc: `${SITE_URL}${p.path}`, lastmod: pageLastmod.get(p.path) })),
	...posts.map(p => ({ loc: `${SITE_URL}/blog/${p.slug}.html`, lastmod: p.updated || p.date }))
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.map(e => `	<url>
		<loc>${xmlEscape(e.loc)}</loc>
		<lastmod>${e.lastmod}</lastmod>
	</url>`).join('\n')}
</urlset>
`;
writeFileSync(join(root, 'sitemap.xml'), sitemap);
console.log(`wrote sitemap.xml (${sitemapEntries.length} URLs)`);

// feed.xml (RSS 2.0)
const buildDate = new Date(`${today}T00:00:00Z`).toUTCString();
const rssItems = posts.map(p => {
	const url = `${SITE_URL}/blog/${p.slug}.html`;
	const pubDate = new Date(`${p.date}T00:00:00Z`).toUTCString();
	return `		<item>
			<title>${xmlEscape(p.title)}</title>
			<link>${xmlEscape(url)}</link>
			<guid isPermaLink="true">${xmlEscape(url)}</guid>
			<pubDate>${pubDate}</pubDate>
			<description>${xmlEscape(p.summary)}</description>
			<enclosure url="${xmlEscape(postPreview(p).url)}" type="${postPreview(p).path.endsWith('.png') ? 'image/png' : 'image/jpeg'}" />
		</item>`;
}).join('\n');
const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
	<channel>
		<title>Paolo Donà — Blog</title>
		<link>${SITE_URL}/blog.html</link>
		<atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
		<description>Notes and writing by Paolo Donà on technology, leadership, AI and life.</description>
		<language>en</language>
		<lastBuildDate>${buildDate}</lastBuildDate>
${rssItems}
	</channel>
</rss>
`;
writeFileSync(join(root, 'feed.xml'), feed);
console.log(`wrote feed.xml (${posts.length} item(s))`);

// llms.txt — concise markdown index for LLM crawlers and agents.
const llms = `# Paolo Donà

> ${profile.summary}

Personal website of Paolo Donà (${SITE_URL}), also written Paolo Dona. Chief Information Officer at Staycity Group. Based between Dublin, Ireland, and Northern Italy. The site is static HTML, with Markdown mirrors and a structured JSON corpus for AI agents. Canonical structured data uses Schema.org JSON-LD and references Paolo as ${SITE_URL}/#paolo.

## Core Pages

${STATIC_PAGES.map(page => `- [${page.title}](${SITE_URL}${page.markdownPath}): ${page.summary}`).join('\n')}

## Structured Data

- [Machine-readable site corpus](${SITE_URL}/site.json): Profile, work history, education, side projects, books, posts, feeds, and canonical URLs as JSON.
- [Full LLM corpus](${SITE_URL}/llms-full.txt): Full Markdown text of the public site and blog posts.
- [Sitemap](${SITE_URL}/sitemap.xml): XML sitemap for crawl discovery.
- [RSS feed](${SITE_URL}/feed.xml): Blog feed.

## Speaking and interviews

${appearances.map(item => `- [${item.name}](${item.url}): ${item.summary}${item.notesUrl ? ` Notes: ${item.notesUrl}` : ''}`).join('\n')}

## Blog Posts

${posts.map(p => `- [${p.title}](${SITE_URL}/blog/${p.slug}.html.md): ${formatHumanDate(p.date)}. ${p.summary}`).join('\n')}

## Contact

${profile.contacts.map(c => `- ${c.label}: ${c.value || c.url}`).join('\n')}

## Optional

- [Human-readable home page](${SITE_URL}/): Canonical visual home page.
- [Human-readable blog index](${SITE_URL}/blog.html): Browser-oriented blog index.
`;
writeFileSync(join(root, 'llms.txt'), llms);
console.log('wrote llms.txt');

// llms-full.txt — full corpus for LLM ingestion.
const llmsFull = `# Paolo Donà — Full Site Corpus

> Personal website of Paolo Donà (${SITE_URL}). This file inlines the full public prose of the static pages and blog posts in Markdown for LLM ingestion. Last built ${today}.

---

${STATIC_PAGES.map(page => `## ${page.title}

- URL: ${SITE_URL}${page.path}
- Markdown: ${SITE_URL}${page.markdownPath}

${page.markdown().trim()}

---`).join('\n\n')}

## Blog posts

${posts.map(p => `### ${p.title}

- URL: ${SITE_URL}/blog/${p.slug}.html
- Markdown: ${SITE_URL}/blog/${p.slug}.html.md
- Published: ${formatHumanDate(p.date)} (${p.date})
- Updated: ${p.updated}
- Summary: ${p.summary}
- Preview image: ${postPreview(p).url}

${p.markdown}

---`).join('\n\n')}
`;
writeFileSync(join(root, 'llms-full.txt'), llmsFull);
console.log('wrote llms-full.txt');
