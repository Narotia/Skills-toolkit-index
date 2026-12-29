// A small drawn example for each tool, keyed by the same full name as in index.html.
// All people, companies and numbers here are made up. The four videos are built from clips.jsx.
const EX = (() => {
const win = (title, html, cls = "") => `<div class="win ${cls}"><b class="bar"><u></u><u></u><u></u>${title}</b><div class="in">${html}</div></div>`;
const pair = (a, A, b, B) => `<div class="pair"><div><i>${a}</i>${A}</div><div><i>${b}</i>${B}</div></div>`;
// Row: [left text, right text, tag colour: r red, y yellow, g green]
const list = (title, ...rows) => win(title, rows.map(([a, b = "", k]) => `<p class="row"><span>${a}</span>${b && `<b class="${k ? "tag " + k : ""}">${b}</b>`}</p>`).join(""));
const lines = x => x.map(l => `<span class="${l[0] === "+" ? "add" : l[0] === "-" ? "del" : ""}">${l || " "}</span>`).join("");
const code = (...x) => `<pre class="code">${lines(x)}</pre>`;
const term = (...x) => win("Terminal", `<pre>${lines(x)}</pre>`, "dark");
const chat = (q, ...a) => `<div class="chat"><p>${q}</p>${a.map(x => `<p>${x}</p>`).join("")}</div>`;
const text = x => `<p class="paper">${x}</p>`;
// Page: strings are text, numbers are grey lines of that width
const doc = (title, ...x) => `<div class="paper doc"><b>${title}</b>${x.map(l => typeof l === "number" ? `<s style="width:${l}%"></s>` : `<p>${l}</p>`).join("")}</div>`;
const sheet = (...rows) => `<table class="sheet">${rows.map((r, i) => `<tr>${r.map(c => i ? `<td>${c}</td>` : `<th>${c}</th>`).join("")}</tr>`).join("")}</table>`;
const board = (...cols) => `<div class="board">${cols.map(([t, ...c]) => `<div><b>${t}</b>${c.map(x => `<p>${x}</p>`).join("")}</div>`).join("")}</div>`;
const flow = (...n) => `<div class="flow">${n.map(x => `<span>${x}</span>`).join("<em>→</em>")}</div>`;
// Scenes fill their frame. Diagrams on a cream background shrink to fit, so labels aren't cut off
const svg = (x, box = "0 0 320 180") => `<svg viewBox="${box}" style="background:#fffaf2" preserveAspectRatio="xMidYMid ${x.startsWith('<rect width="320" height="180" fill="#fffaf2"') ? "meet" : "slice"}">${x}</svg>`;
const video = (n, label) => `<video src="examples/${n}.mp4" poster="examples/${n}.jpg" aria-label="${label}" muted loop playsinline preload="none"${matchMedia("(prefers-reduced-motion:reduce)").matches ? "" : " autoplay"}></video><button type="button">Play</button>`;
const btn = (t, style = "") => `<span class="btn" style="${style}">${t}</span>`;
const plain = `<div class="page plain"><b>Welcome to our website</b><s></s><s></s>${btn("Submit")}</div>`;
const nice = (h = "Bread worth waking up for", b = "Order for Saturday", s = "") => `<div class="page nice" style="${s}"><b>${h}</b>${btn(b)}</div>`;
const bars = (v, c = i => "#d9653b") => v.map((n, i) => `<rect x="${24 + i * 56}" y="${150 - n}" width="38" height="${n}" rx="4" fill="${c(i)}"/>`).join("");
const hills = `<rect width="320" height="180" fill="#f6b26b"/><circle cx="225" cy="70" r="32" fill="#ffe07a"/><path d="M0 180L90 70L160 140L225 95L320 180Z" fill="#a5360f"/><path d="M0 180V150Q90 118 180 150T320 140V180Z" fill="#1f5f5b"/>`;
const person = (x = 160, s = 1) => `<g transform="translate(${x} 0) scale(${s})"><path d="M-62 180C-62 128 -30 118 0 118S62 128 62 180Z" fill="#1f5f5b"/><circle cy="78" r="34" fill="#8d5133"/><path d="M-35 78C-38 34 38 34 35 78C24 58 -8 56 -35 78Z" fill="#2c1809"/></g>`;
const phone = x => `<div class="phone">${x}</div>`;

return {
// Websites and screens
"impeccable:impeccable": pair("Before", plain, "After", nice()),
"taste-skill:taste-skill": pair("Typical AI look", `<div class="page ai"><b>Unlock your potential</b>${btn("Get started")}</div>`, "Made for you", nice("Pots thrown by hand in Leeds", "See the spring kiln", "background:#1f5f5b;color:#fbe9c8")),
"frontend-design:frontend-design": pair("Default font", `<div class="page" style="font-family:Arial"><b>Weekend menu</b><p>Soup 6<br>Pie 11</p></div>`, "Chosen type", `<div class="page" style="background:#fff3dc;font-family:Georgia,serif"><b style="font-size:21px;color:#a5360f">Weekend menu</b><p>Soup … 6<br>Pie … 11</p></div>`),
"antialgorithm:antialgorithm": pair("First ideas", text("BeanHub<br>Coffee Co.<br>Daily Grind"), "Pushed further", text("<b>Second Kettle<br>Nine Past Six<br>The Loud Cup</b>")),
"Framer": win("Framer", `<div class="editor"><div><p>Home</p><p>About</p><p>Contact</p></div>${nice("Studio Marlow", "Book a call", "outline:2px solid #2a7de1")}</div>`),
"design:design-critique": win("Checkout screen", `<div class="notes"><div class="page">${btn("Pay now")}<s></s>${btn("Cancel")}</div><ol><li>Both buttons look equally important</li><li>The total is missing</li><li>Spacing is uneven</li></ol></div>`),
"design:accessibility-review": pair("Hard to read", `<div class="page" style="color:#cfc6ba;background:#fff"><b>Opening hours</b><p>Contrast fails</p></div>`, "Passes", `<div class="page" style="color:#2c1809;background:#fff"><b>Opening hours</b><p>Contrast passes</p></div>`),
"design:design-system": pair("Mixed", `<div class="stack">${btn("Save", "background:#d9653b")}${btn("Save", "background:#2a7de1;border-radius:20px")}${btn("Save", "background:#777;border-radius:0")}</div>`, "One system", `<div class="stack">${btn("Main")}${btn("Secondary", "background:#fff;color:#a5360f;box-shadow:inset 0 0 0 2px #a5360f")}${btn("Disabled", "background:#d9cfc2;color:#6b5a4a")}</div>`),
"design:design-handoff": svg(`<rect width="320" height="180" fill="#fffaf2"/><rect x="70" y="62" width="180" height="52" rx="10" fill="#a5360f"/><text x="160" y="94" text-anchor="middle" fill="#fff" font-size="17" font-weight="700">Book a table</text><g stroke="#2a7de1" fill="none"><path d="M70 48H250M70 42V54M250 42V54M264 62V114M258 62H270M258 114H270"/></g><g fill="#1c5fb0" font-size="13" text-anchor="middle"><text x="160" y="38">180 px</text><text x="290" y="93">52 px</text><text x="160" y="142">Corner 10 px · Color #A5360F</text><text x="160" y="162">Hover: 10% darker</text></g>`),
"Firecrawl:design": pair("A site you like", nice("Slow mornings", "Shop tea"), "DESIGN.md", code("Colors", "  #a5360f main", "  #ffe2b0 page", "Font", "  Serif, 32 px", "Buttons", "  Round, 8 px")),
"Firecrawl:brand-identity": win("Brand kit: Fern & Co.", `<div class="brand"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#1f5f5b"/><path d="M30 48C10 34 20 14 44 14C48 34 40 46 30 48Z" fill="#ffd84d"/></svg><div><div class="sw"><u style="background:#1f5f5b"></u><u style="background:#ffd84d"></u><u style="background:#fbf3dd"></u></div><p>#1F5F5B · #FFD84D · #FBF3DD</p><p style="font-family:Georgia,serif;font-size:19px">Aa Georgia</p></div></div>`),

// Figma
"Figma": win("Figma", `<div class="editor"><div><p>Header</p><p>Photo</p><p>Button</p></div>${nice("Hello, spring", "Shop now", "outline:2px solid #2a7de1")}</div>`),
"Figma:figma-design-to-code": pair("Figma design", nice("Hello, spring", "Shop now"), "Code", code("&lt;Hero&gt;", "  &lt;h1&gt;", "    Hello, spring", "  &lt;/h1&gt;", "  &lt;Button&gt;", "    Shop now", "  &lt;/Button&gt;")),
"Figma:figma-generate-design": pair("Live page", nice("Hello, spring", "Shop now"), "Editable layers", list("Layers", ["▾ Hero"], ["&nbsp;&nbsp;T Heading"], ["&nbsp;&nbsp;▢ Button"])),
"Figma:figma-code-workflows": flow("GitHub repo", "Figma page", "Update when code changes"),
"Figma:figma-generate-library": win("Component library", `<div class="lib">${btn("Main")}${btn("Quiet", "background:#f0d9b8;color:#2c1809")}<span class="field">Your email</span><span class="tag g">Saved</span><span class="tag r">Error</span><div class="sw"><u style="background:#a5360f"></u><u style="background:#1f5f5b"></u><u style="background:#ffd84d"></u></div></div>`),
"Figma:figma-code-connect": pair("In Figma", `<div class="stack">${btn("Buy tickets")}<small>Button / Main</small></div>`, "In your code", code("&lt;Button", '  kind="main"', "&gt;", "  Buy tickets", "&lt;/Button&gt;")),
"Figma:figma-swiftui": pair("iPhone screen", phone("<b>Today</b><p>Walk 20 min</p><p>Water plants</p>"), "SwiftUI", code("List {", '  Text("Walk")', '  Text("Water")', "}", '.navigationTitle(', '  "Today")')),
"Figma:figma-add-prototyping": flow("Home<br><small>tap Menu</small>", "Menu<br><small>tap Soup</small>", "Order"),
"Figma:figma-use-motion": svg(`<rect width="320" height="180" fill="#fffaf2"/><circle class="slide" cx="60" cy="62" r="24" fill="#d9653b"/><path d="M24 118H296" stroke="#b9a68d"/><g fill="#1f5f5b"><path d="M60 110l8 8-8 8-8-8zM160 110l8 8-8 8-8-8zM260 110l8 8-8 8-8-8z"/></g><g font-size="13" fill="#2c1809" text-anchor="middle"><text x="60" y="148">0 s</text><text x="160" y="148">0.5 s</text><text x="260" y="148">1 s</text></g>`),
"Figma:figma-implement-motion": pair("Motion", `<div class="stack">${btn("Add to bag", "animation:pulse 1.4s ease-in-out infinite alternate")}</div>`, "Code", code("button {", "  transition:", "    transform", "    300ms", "    ease-out;", "}")),
"Figma:figma-3d-transforms": pair("Flat", `<div class="stack">${nice("Album", "Play")}</div>`, "3D tilt", `<div class="stack" style="perspective:320px"><div style="width:86%;transform:rotateY(-32deg) rotateX(12deg);box-shadow:14px 14px 0 #0003">${nice("Album", "Play")}</div></div>`),
"Figma:figma-shaders": `<div class="shader"></div>`,
"Figma:figma-generate-diagram": svg(`<rect width="320" height="180" fill="#fffaf2"/><g fill="none" stroke="#2c1809" stroke-width="2"><path d="M100 50H124M196 50H226M160 82V120"/></g><rect x="14" y="30" width="86" height="40" rx="8" fill="#ffe2b0"/><path d="M160 18L198 50L160 82L122 50Z" fill="#ffd84d"/><rect x="226" y="30" width="80" height="40" rx="8" fill="#bfe0d6"/><rect x="112" y="120" width="96" height="40" rx="8" fill="#f3b8a2"/><g font-size="13" text-anchor="middle" fill="#2c1809"><text x="57" y="55">Order in</text><text x="160" y="55">Paid?</text><text x="266" y="55">Ship it</text><text x="160" y="145">Remind them</text><text x="211" y="42">Yes</text><text x="176" y="104">No</text></g>`),
"Figma:figma-use-figjam": `<div class="stickies"><p>Free samples</p><p>Later hours</p><p>Loyalty card</p><p>Window art</p><p>Live music</p><p>Kids' corner</p></div>`,
"Figma:figma-use-slides": `<div class="deck"><div class="page nice"><b>Our spring plan</b></div><div>${[1, 2, 3].map(() => "<u></u>").join("")}</div><small>Speaker notes: thank the team first.</small></div>`,
"Figma:figma-spec": doc("Spec: guest checkout", "<b>Problem</b> 1 in 3 people leave at sign-up", "<b>Goal</b> Buy without an account", "<b>Not included</b> Saved cards", 80, 55),
"Figma:figma-generative-plugins": pair("Your settings", list("Pattern maker", ["Dots", "64"], ["Size", "Mixed"], ["Colors", "3"]), "Result", svg(Array.from({length: 64}, (_, i) => `<circle cx="${10 + i % 8 * 20}" cy="${10 + (i >> 3) * 20}" r="${3 + i * 7 % 6}" fill="${["#a5360f", "#1f5f5b", "#e2a21c"][i * 5 % 3]}"/>`).join(""), "0 0 160 160")),
"Figma:figma-create-new-file": win("New file", `<div class="stack row3"><span>Design</span><span>FigJam</span><span>Slides</span></div>`),
"Figma:figma-use": pair("Before", `<div class="stack">${btn("Buy now")}</div>`, "Edited in place", `<div class="stack">${btn("Get tickets", "background:#1f5f5b;outline:2px solid #2a7de1;outline-offset:4px")}</div>`),

// Writing
"unslop:unslop": pair("Sounds like AI", text("We're thrilled to unlock a seamless new chapter in our journey."), "Sounds human", text("<b>We've moved to a bigger shop on Mill Street. Come and see it.</b>")),
"taste-skill:taste-copywriting": pair("Vague", text("Next-level solutions for modern living."), "Clear", text("<b>Oak shelves, cut to fit your wall. Ready in 10 days.</b>")),
"design:ux-copy": pair("Before", `<div class="paper"><b>Error 402</b><p>Invalid input.</p>${btn("OK", "background:#777")}</div>`, "After", `<div class="paper"><b>Your card has expired</b><p>Use another card to finish.</p>${btn("Change card")}</div>`),
"caveman:caveman": chat("How does Wi-Fi work?", "Box shout. Shout invisible. Phone hear shout. Phone show cat video. Good."),

// Video, images, audio
"Higgsfield MCP": `<div class="gen"><p>“Paper-cut mountains at sunrise”</p>${svg(hills)}</div>`,
"HyperFrames by HeyGen": svg(`${hills}<text class="slide2" x="160" y="92" text-anchor="middle" font-size="46" font-weight="800" fill="#fffaf2">SUNDAY</text>${person()}`),
"remotion:remotion-best-practices": flow("Your video idea", "Captions, maps, music…", "The right Remotion skill"),
"remotion:remotion-create": term("$ npx create-video", "", "my-video/", "  src/Root.tsx", "  src/Scene.tsx", "+ First scene ready"),
"remotion:remotion-markup": video("scene", "Animated title over drawn hills at sunrise"),
"remotion:remotion-elements": video("chart", "Bar chart growing from Monday to Friday"),
"remotion:remotion-captions": video("captions", "Person speaking while each caption word lights up"),
"remotion:remotion-maps": video("map", "Route line drawing itself across a map"),
"remotion:remotion-interactivity": win("Remotion Studio", `<div class="editor"><div style="width:58%"><p>Text: Morning</p><p>Size: 58</p><p>Color: cream</p></div><img src="examples/scene.jpg" alt=""></div>`),
"remotion:remotion-studio": win("Remotion Studio", `<div class="studio"><img src="examples/map.jpg" alt=""><p>▶ 0:02 <span></span></p></div>`, "dark"),
"remotion:remotion-render": list("Exported files", ["🎬 trailer.mp4", "Video"], ["🖼 thumbnail.png", "Image"], ["🎞 timeline.otio", "Editable"]),
"remotion:remotion-multimedia": list("Media details", ["intro.mp3", "0:14 long"], ["beach.mp4", "1920 × 1080"], ["Scene length", "set to 0:14", "g"]),
"remotion:remotion-saas": pair("Customer types", `<div class="paper"><p>Name</p><span class="field">Amara</span><p>Occasion</p><span class="field">Birthday</span></div>`, "Gets a video", svg(`${hills}<g text-anchor="middle" font-size="40" font-weight="800" fill="#fff" stroke="#2c1809" stroke-width="6" paint-order="stroke"><text x="160" y="85">Happy birthday,</text><text x="160" y="130">Amara!</text></g>`, "0 0 320 180").replace("slice", "meet")),
"remotion:remotion-docs": chat("How do I loop a clip?", "Wrap it in <b>&lt;Loop&gt;</b> and set how many frames each round lasts."),
"remotion:remotion-license": list("Do you need a license?", ["Just you", "Free", "g"], ["Team of 3", "Free", "g"], ["Company of 4 or more", "Paid", "y"]),
"remotion:remotion-upgrade": list("package.json", ["remotion", "Updated", "g"], ["@remotion/cli", "Updated", "g"], ["All versions match", "Yes", "g"]),

// Code
"ponytail:ponytail": pair("Too much", code("class DateTool {", "  constructor()", "  parse()", "  format()", "  validate()", "  … 40 lines"), "Ponytail", code('&lt;input', '  type="date"&gt;')),
"Graphify": svg(`<rect width="320" height="180" fill="#fffaf2"/><g stroke="#b9a68d" stroke-width="2"><path d="M160 90L62 42M160 90L262 40M160 90L70 142M160 90L254 144M262 40L254 144"/></g><g font-size="13" text-anchor="middle"><circle cx="160" cy="90" r="34" fill="#a5360f"/><text x="160" y="94" fill="#fff">checkout</text><g fill="#ffe2b0"><circle cx="62" cy="42" r="28"/><circle cx="262" cy="40" r="28"/><circle cx="70" cy="142" r="28"/><circle cx="254" cy="144" r="28"/></g><text x="62" y="46">cart</text><text x="262" y="44">email</text><text x="70" y="146">prices</text><text x="254" y="148">orders</text></g>`),
"graphify:graphify": chat("What uses sendReceipt?", "<b>3 places:</b> checkout, refunds and the weekly report."),
"code-review": win("Review: discount code", `<pre>${lines(["- if (total > 50)", "+ if (total >= 50)"])}</pre><p class="note">An order of exactly 50 missed its discount.</p>`),
"security-review": list("Security review", ["Password saved as plain text", "High", "r"], ["Upload accepts any file type", "Medium", "y"], ["Login limits attempts", "OK", "g"]),
"simplify": pair("Before", code("if (open) {", "  return true", "} else {", "  return false", "}"), "After", code("return open")),
"run": win("localhost:3000", `<div class="stack"><b>Tip calculator</b><span class="field">Bill 40.00</span><span class="tag g">✓ Tip shows 8.00</span></div>`),
"ponytail:ponytail-review": list("Review", ["Crashes if the cart is empty", "Fix", "r"], ["Loads every order at once", "Slow", "y"], ["12 lines nobody uses", "Delete", "y"]),
"ponytail:ponytail-audit": list("Whole project, worst first", ["1. Admin page has no login", "Security", "r"], ["2. Payments have no tests", "Risk", "r"], ["3. Two date libraries", "Delete one", "y"]),
"ponytail:ponytail-debt": list("Shortcuts to revisit", ["Holds 100 orders", "orders.js"], ["One currency only", "price.js"], ["No retry on email", "mail.js"]),
"ponytail:ponytail-help": list("Ponytail commands", ["Check a change", "/ponytail-review"], ["Check the project", "/ponytail-audit"], ["Turn it off", "stop ponytail"]),
"Firecrawl:read-docs": pair("Your error", code("TypeError:", "render is not", "a function"), "From the docs", text("<b>Renamed in the new version.</b> Use createRoot instead.")),
"claude-api": pair("Your app", `<div class="chat"><p>Is the soup vegan?</p><p>Yes, today's is.</p></div>`, "Code", code("client.messages", "  .create({", "    model,", "    max_tokens,", "    messages", "  })")),
"init": doc("CLAUDE.md", "<b>Run</b> npm start", "<b>Test</b> npm test", "<b>Layout</b> Pages are in /app", 70, 50),

// Research
"Firecrawl": pair("Web page", `<div class="page plain"><b>Bike shop</b><s></s><s></s><s></s></div>`, "Clean data", sheet(["Bike", "Price"], ["City", "420"], ["Trail", "690"], ["Kids", "180"])),
"Perplexity MCP": flow("Your task", "Perplexity works on it", "Answer back in Claude"),
"deep-research": doc("Report: opening a food truck", "<b>In short:</b> start with weekend markets", 95, 88, "<b>Costs</b> · <b>Permits</b> · <b>Rivals</b>", 92, 60),
"Firecrawl:firecrawl-deep-research": doc("Which towns ban plastic bags?", "Three nearby towns do. <sup>[1][2]</sup>", 90, 70, "<small>[1] Town council page<br>[2] Local newspaper</small>"),
"Firecrawl:firecrawl": chat("When does the city museum open?", "10 am, Tuesday to Sunday.<br><small>Source: the museum's own site</small>"),
"Firecrawl:news-coverage": list("This week: electric buses", ["City orders 40 new buses", "Mon"], ["Drivers begin training", "Wed"], ["First route opens", "Fri"]),
"Firecrawl:read-literature": list("Does walking help sleep?", ["Trial, 120 adults", "Supports", "g"], ["Review of 14 studies", "Supports", "g"], ["Small trial, 18 adults", "Unclear", "y"]),
"Firecrawl:video-transcripts": list("Podcast: starting a garden", ["Pick the sunny side", "02:14"], ["“Water less, but deeper”", "11:40"], ["Best first plants", "19:05"]),
"design:user-research": doc("Interview guide", "1. Tell me about the last time you booked a trip.", "2. What was annoying?", "3. What did you do next?"),
"design:research-synthesis": pair("Raw notes", `<div class="stickies two"><p>Too slow</p><p>Got lost</p><p>Slow!</p><p>Where's help?</p></div>`, "Themes", list("Top issues", ["Speed", "7"], ["Finding help", "5"], ["Price", "2"])),

// Business
"Firecrawl:find-leads": sheet(["Name", "Role", "City"], ["Maya R.", "Marketing lead", "Austin"], ["Tom B.", "Brand manager", "Dallas"], ["Ines K.", "Head of growth", "Houston"]),
"Firecrawl:enrich-lead": pair("What you had", sheet(["Name", "Job"], ["Maya R.", "?"], ["Tom B.", "?"]), "Filled in", sheet(["Name", "Job"], ["Maya R.", "Marketing lead"], ["Tom B.", "Brand manager"])),
"Firecrawl:business-contact-research": list("Fern & Co. Florists", ["Email", "hello@fern.example"], ["Phone", "555-0142"], ["Found on", "Contact page"]),
"Firecrawl:seo-audit": list("Site check", ["Home page has no description", "Fix first", "r"], ["2 broken links", "Fix", "y"], ["Page titles", "Good", "g"]),
"Firecrawl:prices-and-plans": sheet(["App", "Monthly", "Users"], ["App A", "$8", "1"], ["App B", "$12", "5"], ["App C", "$20", "No limit"]),
"Firecrawl:markets-and-filings": svg(`<rect width="320" height="180" fill="#fffaf2"/><text x="20" y="32" font-size="15" font-weight="700" fill="#2c1809">Sample Co. · one year</text><path d="M20 140L60 122L100 130L140 96L180 106L220 74L260 82L300 48V168H20Z" fill="#bfe0d6"/><path d="M20 140L60 122L100 130L140 96L180 106L220 74L260 82L300 48" fill="none" stroke="#1f5f5b" stroke-width="4"/>`),

// Planning
"grill-me:grill-me": chat("I want to open a café.", "Who comes in at 3 pm on a rainy Tuesday?", "What happens if rent goes up?"),
"Notion": win("Notion", `<b style="font-size:17px">🌿 Shop launch</b><p>☑ Choose a name</p><p>☑ Sign the lease</p><p>☐ Order shelves</p><p>☐ Plan opening day</p>`),
"Linear": board(["To do", "Add search", "Fix logo"], ["Doing", "Guest checkout"], ["Done", "Login page"]),
"Asana": sheet(["Task", "Owner", "Due"], ["Book venue", "Sam", "Mar 3"], ["Send invites", "Lee", "Mar 10"], ["Order food", "Ana", "Mar 17"]),
"Gmail": win("Reply draft", `<p><b>To:</b> Priya</p><p>Hi Priya,</p><p>Thursday at 2 works well. I'll bring the samples.</p>${btn("Send")}`),
"morning": doc("Good morning · Tuesday", "<b>9:30</b> Call with Priya", "<b>14:00</b> Dentist", "<b>Reply to:</b> Sam, about the venue", "<b>Due today:</b> Send the quote"),
"Slack": win("# launch", `<p><b>Sam</b> Are we still on for Friday?</p><p><b>Lee</b> Yes, moved to 3 pm.</p><p class="note">Summary: launch is Friday, 3 pm.</p>`),
"Atlassian": board(["To do", "SHOP-12 Refund bug"], ["In review", "SHOP-9 New menu"], ["Done", "SHOP-4 Map"]),
"Intercom": list("What customers ask about", ["Where is my order?", "42"], ["Change my address", "18"], ["Refund time", "11"]),

// Documents
"docs": doc("Proposal: garden redesign", 95, 90, 70, "<b>Timeline</b> 6 weeks", "<b>Price</b> 4,200", 85),
"Claude Docs": doc("Meeting notes", "<mark>Open on Sundays?</mark>", "<small>💬 Lee: Let's try it in May.</small>", 90, 75, 50),
"Claude artifacts": `<img src="examples/page.jpg" alt="">`,
"docx": doc("Contract.docx", "Payment is due within <del>30</del> <ins>14</ins> days.", 92, 85, "<small>💬 Ana: Is 14 enough?</small>", 60),
"pdf": pair("Scanned PDF", `<div class="paper doc" style="transform:rotate(-2deg);filter:grayscale(1)"><b>Receipt</b><p>Tea 3.50<br>Cake 4.00</p></div>`, "Usable data", sheet(["Item", "Price"], ["Tea", "3.50"], ["Cake", "4.00"])),
"pptx": `<div class="deck"><div class="page nice" style="background:#1f5f5b;color:#fbf3dd"><b>Sales are up 18%</b></div><div><u></u><u></u><u></u></div><small>pitch.pptx · 4 slides</small></div>`,
"xlsx": sheet(["Month", "Sales", "Costs", "Profit"], ["Jan", "900", "600", "300"], ["Feb", "1,100", "650", "450"], ["Total", "2,000", "1,250", "<b>750</b>"]),
"google-workspace": win("Google Drive", `<p class="row"><span>📄 Client notes</span><b class="tag g">Edited</b></p><p class="row"><span>📊 Budget</span><b class="tag g">Row added</b></p><p class="row"><span>📽 Pitch</span><b>Unchanged</b></p>`),
"dataviz": pair("Confusing", svg(`<rect width="320" height="180" fill="#fff"/>${bars([60, 90, 75, 110, 95], i => ["red", "lime", "blue", "magenta", "cyan"][i])}`).replace("slice", "meet"), "Clear", svg(`<rect width="320" height="180" fill="#fffaf2"/>${bars([60, 75, 90, 95, 110], i => i === 4 ? "#a5360f" : "#e3c79f")}<text x="267" y="32" text-anchor="middle" font-size="20" font-weight="700" fill="#a5360f">110</text>`).replace("slice", "meet")),
"artifact-emulator": pair("Spotted", `<div class="page nice"><b style="white-space:nowrap">Summer opening hours</b><span class="tag r">Text cut off</span></div>`, "Fixed", `<div class="page nice"><b>Summer opening hours</b><span class="tag g">Fits</span></div>`),

// Everyday
"Firecrawl:shopping": list("Waterproof backpack under $80", ["🎒 Trail 25L", "$64 ★ 4.6"], ["🎒 City Roll", "$72 ★ 4.4"], ["🎒 Daypack", "$49 ★ 4.1"]),
"Firecrawl:coupon-codes": list("Codes for a shoe store", ["WALK15", "15% off", "g"], ["FREESHIP", "Orders over $50", "y"], ["SPRING", "Expired", "r"]),
"Firecrawl:flights-and-hotels": list("Lisbon, May 4 to 9", ["✈ Nonstop, 9:10 am", "$212"], ["✈ One stop, 1:30 pm", "$168"], ["🏨 Old town, free cancel", "$95 a night"]),
"Firecrawl:local-businesses": svg(`<rect width="320" height="180" fill="#fbf3dd"/><path d="M0 60H320M0 130H320M90 0V180M220 0V180" stroke="#fff" stroke-width="16"/><path d="M0 20Q160 60 320 10V0H0Z" fill="#a9d6d5"/>${[[90, 60], [220, 130], [160, 60]].map(([x, y], i) => `<path d="M${x} ${y}C${x - 22} ${y - 26} ${x - 12} ${y - 44} ${x} ${y - 44}S${x + 22} ${y - 26} ${x} ${y}Z" fill="${i ? "#1f5f5b" : "#a5360f"}"/>`).join("")}<rect x="16" y="78" width="150" height="42" rx="8" fill="#fff"/><g font-size="13" fill="#2c1809"><text x="26" y="96" font-weight="700">Rosa's Kitchen ★ 4.7</text><text x="26" y="112">Open until 10 pm</text></g>`),
"Firecrawl:property-listings": `<div class="homes">${[["2 bed, garden", "$1,450", "#f6b26b"], ["1 bed, balcony", "$1,180", "#a9d6d5"]].map(([a, b, k]) => `<div><svg viewBox="0 0 140 90"><rect width="140" height="90" fill="${k}"/><path d="M25 48L70 16L115 48Z" fill="#a5360f"/><rect x="35" y="46" width="70" height="44" fill="#fffaf2"/><rect x="62" y="60" width="16" height="30" fill="#1f5f5b"/></svg><b>${b} a month</b><p>${a}</p></div>`).join("")}</div>`,
"Firecrawl:job-postings": list("Remote design jobs", ["Product designer", "$85k"], ["UX writer", "$70k"], ["Design intern", "Paid"]),
"Firecrawl:fantasy-sports": list("Who to start this week", ["Player A, weak defense", "Start", "g"], ["Player B, sore knee", "Wait", "y"], ["Player C, not playing", "Sit", "r"]),
"Personal Finance": win("Last month", `${[["Rent", 90], ["Food", 48], ["Travel", 26], ["Subscriptions", 18]].map(([a, n]) => `<p class="meter"><span>${a}</span><u style="width:${n / 2}%"></u></p>`).join("")}<p class="note">2 subscriptions you haven't used</p>`),

// Setup
"skill-creator": pair("You keep saying", text("Use short titles. British spelling. No emoji."), "Saved as a skill", code("name: house-style", "description:", "  How we write", "", "Short titles.", "British spelling.")),
"loop": list("Every 5 minutes", ["10:00 Site still updating", "Wait", "y"], ["10:05 Site still updating", "Wait", "y"], ["10:10 Site is live", "Done", "g"]),
"update-config": pair("You ask", text("Tidy my code after every edit."), "settings.json", code('"hooks": {', '  "PostToolUse":', '    "prettier"', "}")),
"fewer-permission-prompts": pair("Before", `<div class="paper"><p>Allow <b>git status</b>?</p><p>Allow <b>ls</b>?</p><p>Allow <b>git log</b>?</p></div>`, "After", `<div class="paper"><p>✓ git status</p><p>✓ ls</p><p>✓ git log</p></div>`),
"keybindings-help": `<div class="keys"><kbd>Ctrl</kbd> + <kbd>S</kbd><em>→</em><b>Your own action</b></div>`,
"plugin-authoring": win("Claude Code", `<div class="editor"><div style="width:62%"><p>You: fix the header</p><p>Claude: Done.</p></div><div style="width:38%;background:#1f5f5b;color:#fff"><b>My panel</b><p>Tests: 14 ✓</p><p>Branch: main</p></div></div>`, "dark"),
"session-start-hook": term("Session started", "$ npm install", "+ Packages ready", "$ npm test", "+ 14 tests passed"),
"claude-mem": pair("Monday", text("You fix the login bug together. claude-mem takes notes."), "Tuesday", `<div class="chat"><p>Where were we?</p><p>Login is fixed. Next is the signup page.</p></div>`),
"import-memory": pair("Other assistant", text("Vegetarian. Writes in British English. Runs a florist."), "Claude", text("<b>✓ Vegetarian<br>✓ British English<br>✓ Runs a florist</b>")),
"chrome-browser": win("Your Chrome · signed in", `<p>Expense form</p><span class="field">Train ticket</span><span class="field">24.50</span><p class="note">Claude is filling this in</p>`),
"built-in-browser": win("Claude desktop app", `<div class="editor"><div style="width:42%"><p>You: make the title bigger</p><p>Claude: Done.</p></div>${nice("Studio Marlow", "Book")}</div>`),
"computer-use": win("Your desktop", `<div class="desk"><div class="paper"><b>Notes</b><p>Buy stamps</p></div>${svg('<path d="M4 2V24L10 18L14 28L19 26L15 16H23Z" fill="#fff" stroke="#2c1809" stroke-width="2"/>', "0 0 30 30")}</div>`),
"iphone-widget-builder": phone(`<div class="wid"><b>12</b> days to Lisbon</div><div class="apps">${"<u></u>".repeat(8)}</div>`),
"android-widget-builder": phone(`<div class="apps">${"<u></u>".repeat(4)}</div><div class="wid" style="background:#1f5f5b;color:#fff;border-radius:22px">💧 Water: <b>5</b> of 8</div><div class="apps">${"<u></u>".repeat(4)}</div>`),
};
})();
