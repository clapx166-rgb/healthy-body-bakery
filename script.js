/* ══════════════════════════════════════════════════════════════
   Healthy Body Bakery
   Every string below is transcribed from healthybodybakery.net.
   Nothing here is invented. Items carry only the dietary codes the
   source assigns them — an unlabelled item is unlabelled on the
   source too, and must not be given a code here.
   ══════════════════════════════════════════════════════════════ */

/* Where the contact form posts. Leave empty and the form composes a
   real email to the bakery instead — which works with no backend at
   all. Put a Formspree/Basin/Netlify endpoint here to collect
   submissions server-side instead. */
const FORM_ENDPOINT = '';
const BAKERY_EMAIL  = 'officeadmin@healthybodybakery.net';

/* ── Hours ─────────────────────────────────────────────────────
   The homepage set, confirmed authoritative. /location-hours on the
   live site still shows a conflicting, older set — do not use it.
   Index 0 = Sunday. null = closed. Minutes from midnight, local to
   the bakery (America/Chicago). */
const HOURS = [
  null,                 // Sun  closed
  null,                 // Mon  closed
  [8 * 60, 16 * 60],    // Tue  8:00am – 4:00pm
  [8 * 60, 16 * 60],    // Wed
  [8 * 60, 16 * 60],    // Thu
  [8 * 60, 16 * 60],    // Fri
  [8 * 60, 13 * 60]     // Sat  8:00am – 1:00pm
];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/* ── The catalogue ────────────────────────────────────────────── */
const FROSTING_CC = 'Butter, Cream Cheese, Powdered Sugar*';
const GF_FLOURS   = "Bob's Red Mill Gluten Free All Purpose Baking Flour, Bob's Red Mill Gluten Free 1-to-1 Baking Flour";

const CATALOGUE = [
  {
    cat: 'Cake by the slice',
    items: [
      { n: 'Apple Spice', t: [], i: 'Pure Dark Rye Flour, Unsweetened Applesauce, Raw Cane Demerara Sugar, Olive Oil, Almond Milk, Cage Free Eggs, Baking Powder, Apple Pie Spice, Baking Soda', f: FROSTING_CC, k: 'Pure Dark Rye Flour' },
      { n: 'Banana', t: [], i: 'Bananas*, Pure Dark Rye Flour, Raw Cane Demerara Sugar, Olive Oil, Cage Free Eggs, Baking Soda', f: FROSTING_CC, k: 'Bananas*' },
      { n: 'Black Cocoa', t: [], i: 'Pure Dark Rye Flour, Raw Cane Demerara Sugar, Water, Olive Oil, Black Cocoa, Natural Cocoa, Cage Free Eggs, Baking Soda, Baking Powder, Sea Salt', f: FROSTING_CC + ', Black Cocoa', k: 'Black Cocoa' },
      { n: 'Carrot', t: [], i: 'Carrots*, Pure Dark Rye Flour, Raw Cane Demerara Sugar, Olive Oil, Cage Free Eggs, Baking Soda, Baking Powder, Cinnamon, Sea Salt', f: FROSTING_CC, k: 'Carrots*' },
      { n: 'Coconut', t: [], i: 'Pure Dark Rye Flour, Raw Cane Demerara Sugar, Coconut Flour, Olive Oil, Cage Free Eggs, Water, Unsweetened Coconut, Coconut Flavor, Baking Soda, Baking Powder, Sea Salt', f: FROSTING_CC + ', Coconut Flavor', k: 'Coconut Flour' },
      { n: 'Double Chocolate', t: [], i: 'Pure Dark Rye Flour, Raw Cane Demerara Sugar, Water, Olive Oil, Natural Cocoa, Cage Free Eggs, Baking Soda, Baking Powder, Sea Salt', f: FROSTING_CC + ', Black Cocoa, Natural Cocoa', k: 'Natural Cocoa' },
      { n: 'Lemon Citrus', t: ['gf'], i: GF_FLOURS + ', Raw Cane Demerara Sugar, Olive Oil, Lemon Juice*, Water, Lime Juice*, Cage Free Eggs, Unsweetened Applesauce, Pure Lemon Extract, Baking Soda, Baking Powder', f: FROSTING_CC + ', Pure Lemon Extract', k: "Bob's Red Mill Gluten Free All Purpose Baking Flour" },
      { n: 'Red Velvet', t: [], i: 'Pure Dark Rye Flour, Raw Cane Demerara Sugar, Water, Olive Oil, Natural Cocoa, Cage Free Eggs, Apple Cider Vinegar, Baking Soda, Beet Juice or Powder*, Baking Powder, Sea Salt', f: FROSTING_CC, k: 'Beet Juice or Powder*' },
      { n: 'Strawberry', t: [], i: 'Pure Dark Rye Flour, Raw Cane Demerara Sugar, Strawberry Preserves, Olive Oil, Cage Free Eggs, Baking Soda', f: FROSTING_CC, k: 'Strawberry Preserves' },
      { n: 'Vanilla', t: ['gf'], i: GF_FLOURS + ', Water, Raw Cane Demerara Sugar, Olive Oil, Cage Free Eggs, Honey, Unsweetened Applesauce, Pure Vanilla, Baking Soda, Baking Powder, Sea Salt', f: FROSTING_CC + ', Pure Vanilla', k: 'Pure Vanilla' },
      { n: 'Raisin War', t: ['v'], i: 'Raisins, Pure Dark Rye Flour, Water, Raw Cane Demerara Sugar, Olive Oil, Baking Soda, Pumpkin Pie Spice, Cinnamon, Sea Salt', f: 'Dairy Free Spread, Powdered Sugar*, Cinnamon', k: 'Raisins' }
    ]
  },
  {
    cat: 'Cupcakes',
    items: [
      { n: 'Apple Spice', t: [], i: 'Pure Dark Rye Flour, Unsweetened Applesauce, Raw Cane Demerara Sugar, Olive Oil, Almond Milk, Cage Free Eggs, Baking Powder, Apple Pie Spice, Baking Soda', f: FROSTING_CC, k: 'Pure Dark Rye Flour' },
      { n: 'Banana', t: [], i: 'Bananas*, Pure Dark Rye Flour, Raw Cane Demerara Sugar, Olive Oil, Cage Free Eggs, Baking Soda', f: FROSTING_CC, k: 'Bananas*' },
      { n: 'Black Cocoa', t: [], i: 'Pure Dark Rye Flour, Raw Cane Demerara Sugar, Water, Olive Oil, Black Cocoa, Natural Cocoa, Cage Free Eggs, Baking Soda, Baking Powder, Sea Salt', f: FROSTING_CC + ', Black Cocoa', k: 'Black Cocoa' },
      { n: 'Carrot', t: [], i: 'Carrots*, Pure Dark Rye Flour, Raw Cane Demerara Sugar, Olive Oil, Cage Free Eggs, Baking Soda, Baking Powder, Cinnamon, Sea Salt', f: FROSTING_CC, k: 'Carrots*' },
      { n: 'Double Chocolate', t: [], i: 'Pure Dark Rye Flour, Raw Cane Demerara Sugar, Water, Olive Oil, Natural Cocoa, Cage Free Eggs, Baking Soda, Baking Powder, Sea Salt', f: FROSTING_CC + ', Black Cocoa, Natural Cocoa', k: 'Natural Cocoa' },
      { n: 'Lemon Citrus', t: ['gf'], i: GF_FLOURS + ', Raw Cane Demerara Sugar, Olive Oil, Lemon Juice*, Water, Lime Juice*, Cage Free Eggs, Unsweetened Applesauce, Pure Lemon Extract, Baking Soda, Baking Powder', f: FROSTING_CC + ', Pure Lemon Extract', k: "Bob's Red Mill Gluten Free All Purpose Baking Flour" },
      { n: 'Red Velvet', t: [], i: 'Pure Dark Rye Flour, Raw Cane Demerara Sugar, Water, Olive Oil, Natural Cocoa, Cage Free Eggs, Apple Cider Vinegar, Baking Soda, Beet Juice or Powder*, Baking Powder, Sea Salt', f: FROSTING_CC, k: 'Beet Juice or Powder*' },
      { n: 'Strawberry', t: [], i: 'Pure Dark Rye Flour, Raw Cane Demerara Sugar, Strawberry Preserves, Olive Oil, Cage Free Eggs, Baking Soda', f: FROSTING_CC, k: 'Strawberry Preserves' },
      { n: 'Vanilla', t: ['gf'], i: GF_FLOURS + ', Water, Raw Cane Demerara Sugar, Olive Oil, Cage Free Eggs, Honey, Unsweetened Applesauce, Pure Vanilla, Baking Soda, Baking Powder, Sea Salt', f: FROSTING_CC + ', Pure Vanilla', k: 'Pure Vanilla' }
    ]
  },
  {
    cat: 'Muffins',
    note: 'Every muffin is dairy free.',
    items: [
      { n: 'Apple Spice', t: ['df'], i: 'Pure Dark Rye Flour, Unsweetened Applesauce, Raw Cane Demerara Sugar, Olive Oil, Almond Milk, Cage Free Eggs, Baking Powder, Apple Pie Spice, Baking Soda', k: 'Unsweetened Applesauce' },
      { n: 'Banana', t: ['df'], i: 'Bananas*, Pure Dark Rye Flour, Raw Cane Demerara Sugar, Olive Oil, Cage Free Eggs, Baking Soda', k: 'Bananas*' },
      { n: 'Black Cocoa', t: ['df'], i: 'Pure Dark Rye Flour, Raw Cane Demerara Sugar, Water, Olive Oil, Black Cocoa, Natural Cocoa, Cage Free Eggs, Baking Soda, Baking Powder, Sea Salt', k: 'Black Cocoa' },
      { n: 'Blueberry', t: ['df'], i: 'Pure Dark Rye Flour, Raw Cane Demerara Sugar, Blueberries*, Unsweetened Applesauce, Cage Free Eggs, Olive Oil, Baking Soda', k: 'Blueberries*' },
      { n: 'Carrot', t: ['df'], i: 'Carrots*, Pure Dark Rye Flour, Raw Cane Demerara Sugar, Olive Oil, Cage Free Eggs, Baking Soda, Baking Powder, Cinnamon, Sea Salt', k: 'Carrots*' },
      { n: 'Lemon Citrus', t: ['df', 'gf'], i: GF_FLOURS + ', Raw Cane Demerara Sugar, Olive Oil, Lemon Juice*, Water, Lime Juice*, Cage Free Eggs, Unsweetened Applesauce, Pure Lemon Extract, Baking Soda, Baking Powder', k: "Bob's Red Mill Gluten Free All Purpose Baking Flour" },
      { n: 'Natural Cocoa', t: ['df'], i: 'Pure Dark Rye Flour, Raw Cane Demerara Sugar, Water, Olive Oil, Natural Cocoa, Cage Free Eggs, Baking Soda, Baking Powder, Sea Salt', k: 'Natural Cocoa' },
      { n: 'Red Velvet', t: ['df'], i: 'Pure Dark Rye Flour, Raw Cane Demerara Sugar, Water, Olive Oil, Natural Cocoa, Cage Free Eggs, Apple Cider Vinegar, Baking Soda, Beet Juice or Powder*, Baking Powder, Sea Salt', k: 'Beet Juice or Powder*' },
      { n: 'Strawberry', t: ['df'], i: 'Pure Dark Rye Flour, Raw Cane Demerara Sugar, Strawberry Preserves, Olive Oil, Cage Free Eggs, Baking Soda', k: 'Strawberry Preserves' },
      { n: 'Vanilla', t: ['df', 'gf'], i: GF_FLOURS + ', Water, Raw Cane Demerara Sugar, Olive Oil, Cage Free Eggs, Honey, Unsweetened Applesauce, Pure Vanilla, Baking Soda, Baking Powder, Sea Salt', k: 'Pure Vanilla' }
    ]
  },
  {
    cat: 'Traditional cheesecake by the slice',
    items: [
      { n: 'Original', t: [], i: 'Cream Cheese, Cage Free Eggs, Evaporated Sugar Cane*, Vanilla Whey Protein', k: 'Vanilla Whey Protein' },
      { n: 'Citrus', t: [], i: 'Cream Cheese, Cage Free Eggs, Evaporated Sugar Cane*, Lemon/Lime Juice*, Sour Cream', k: 'Lemon/Lime Juice*' },
      { n: 'Creamsicle', t: [], i: 'Cream Cheese, Cage Free Eggs, Evaporated Sugar Cane*, Vanilla Whey Protein, Sour Cream, Lemon Juice*, Orange Oil', k: 'Orange Oil' },
      { n: 'Double Chocolate', t: [], i: 'Cream Cheese, Cage Free Eggs, Evaporated Sugar Cane*, Natural Cocoa, Sour Cream', k: 'Natural Cocoa' },
      { n: 'Peanut Butter Chocolate', t: [], i: 'Cream Cheese, Cage Free Eggs, Evaporated Sugar Cane*, Peanut Butter, Natural Cocoa, Sour Cream', k: 'Peanut Butter' },
      { n: 'Vanilla', t: [], i: 'Cream Cheese, Cage Free Eggs, Evaporated Sugar Cane*, Vanilla Whey Protein, Sour Cream', k: 'Vanilla Whey Protein' },
      { n: 'Vanilla Latte', t: [], i: 'Cream Cheese, Cage Free Eggs, Evaporated Sugar Cane*, Vanilla Whey Protein, Sour Cream, Instant Coffee', k: 'Instant Coffee' }
    ]
  },
  {
    cat: 'Keto friendly cheesecake by the slice',
    note: 'Crustless and low carb. Sweetened with an organic stevia/erythritol blend rather than sugar.',
    items: [
      { n: 'Citrus', t: ['kf', 'gf'], i: 'Cream Cheese, Cage Free Eggs, Stevia/Erythritol Blend*, Lemon/Lime Juice*, Sour Cream', k: 'Stevia/Erythritol Blend*' },
      { n: 'Creamsicle', t: ['kf', 'gf'], i: 'Cream Cheese, Cage Free Eggs, Stevia/Erythritol Blend*, Vanilla Whey Protein, Sour Cream, Lemon Juice*, Orange Oil', k: 'Stevia/Erythritol Blend*' },
      { n: 'Double Chocolate', t: ['kf', 'gf'], i: 'Cream Cheese, Cage Free Eggs, Stevia/Erythritol Blend*, Natural Cocoa, Sour Cream', k: 'Stevia/Erythritol Blend*' },
      { n: 'Peanut Butter Chocolate', t: ['kf', 'gf'], i: 'Cream Cheese, Cage Free Eggs, Stevia/Erythritol Blend*, Peanut Butter, Natural Cocoa, Sour Cream', k: 'Stevia/Erythritol Blend*' },
      { n: 'Vanilla', t: ['kf', 'gf'], i: 'Cream Cheese, Cage Free Eggs, Stevia/Erythritol Blend*, Vanilla Whey Protein, Sour Cream', k: 'Stevia/Erythritol Blend*' },
      { n: 'Vanilla Latte', t: ['kf', 'gf'], i: 'Cream Cheese, Cage Free Eggs, Stevia/Erythritol Blend*, Vanilla Whey Protein, Sour Cream, Instant Coffee', k: 'Stevia/Erythritol Blend*' }
    ]
  },
  {
    cat: 'Cookies',
    items: [
      { n: 'Almond Butter', t: ['kf'], i: 'Pure Dark Rye Flour, Almond Butter, Butter, Stevia/Erythritol Blend*, Cage Free Eggs, Vanilla Whey Protein, Baking Soda, Baking Powder', k: 'Almond Butter' },
      { n: 'Black Cocoa Peanut Butter', t: ['kf'], i: 'Pure Dark Rye Flour, Peanut Butter, Butter, Stevia/Erythritol Blend*, Cage Free Eggs, Coconut Flour, Black Cocoa, Baking Soda, Baking Powder', k: 'Black Cocoa' },
      { n: 'Chewy Ginger Molasses', t: [], i: 'Pure Dark Rye Flour, Raw Cane Demerara Sugar, Blackstrap Molasses, Butter, Cage Free Eggs, Cinnamon, Ginger, Pure Vanilla, Baking Soda, Sea Salt', k: 'Blackstrap Molasses' },
      { n: 'Chocolate Sunflower Butter', t: ['kf'], i: 'Pure Dark Rye Flour, Sunflower Butter, Butter, Stevia/Erythritol Blend*, Cage Free Eggs, Coconut Flour, Natural Cocoa, Baking Soda, Baking Powder', k: 'Sunflower Butter' },
      { n: 'Oat Chocolate Chip', t: ['gf'], i: "Oats*, Bob's Red Mill Gluten Free All Purpose Baking Flour, Bittersweet Chocolate Chips, Raw Cane Demerara Sugar, Butter, Cage Free Eggs, Bob's Red Mill Gluten Free 1-to-1 Baking Flour, Pure Vanilla, Sea Salt", k: 'Oats*' },
      { n: 'Oat Raisin', t: ['gf'], i: "Oats*, Bob's Red Mill Gluten Free All Purpose Baking Flour, Raisins, Raw Cane Demerara Sugar, Butter, Cage Free Eggs, Bob's Red Mill Gluten Free 1-to-1 Baking Flour, Pure Vanilla, Cinnamon, Sea Salt", k: 'Oats*' },
      { n: 'Peanut Butter', t: ['kf'], i: 'Pure Dark Rye Flour, Peanut Butter, Butter, Stevia/Erythritol Blend*, Cage Free Eggs, Peanut Butter Whey, Baking Soda, Baking Powder', k: 'Peanut Butter' }
    ]
  },
  {
    cat: 'Bars',
    items: [
      { n: 'Brownie', t: ['df'], i: 'Raw Cane Demerara Sugar, Pure Dark Rye Flour, Olive Oil, Cage Free Eggs, Natural Cocoa, Black Cocoa, Sea Salt, Baking Powder', k: 'Black Cocoa' },
      { n: 'Oat Bar with Cranberries & Chocolate Chips', t: [], i: 'Oats*, Pure Dark Rye Flour, Raw Cane Demerara Sugar, Cranberries, Bittersweet Chocolate Chips, Butter, Cage Free Eggs, Baking Soda, Baking Powder, Cinnamon', k: 'Cranberries' },
      { n: 'Oat Bar with Raisins', t: [], i: 'Oats*, Pure Dark Rye Flour, Raw Cane Demerara Sugar, Raisins, Butter, Cage Free Eggs, Baking Soda, Baking Powder, Cinnamon', k: 'Oats*' }
    ]
  },
  {
    cat: 'Meals & sides',
    items: [
      { n: 'Grab-n-Go Meals', t: [], i: 'Protein, Rice, Vegetables', k: 'Protein' },
      { n: 'Sandwiches', t: [], i: "Spelt Bread, Boar's Head Simplicity All Natural Meat (flavors vary), Boar's Head Cheese (flavors vary), Boar's Head Hummus (flavors vary), Olive Oil, Lettuce*, Tomato*, Fresh Herbs (Basil, Thyme, Rosemary)", k: 'Spelt Bread' }
    ]
  },
  {
    /* These are on the daily board but their ingredient lists are not
       published anywhere on the source site. Leaving them out entirely
       would badly under-report what is available: without them the
       vegan filter returns a single item, when the board carries
       several. They are listed with their real codes and an explicit
       note, rather than being given ingredients they never published. */
    cat: 'Also on the daily board',
    note: 'These rotate on the board. Their ingredient lists are not published online, so call and ask before ordering if something matters.',
    items: [
      { n: 'Mandarin Orange cake', t: ['gf', 'v', 'df'], noList: true },
      { n: 'Peach cake',           t: ['gf', 'v', 'df'], noList: true },
      { n: 'Vanilla cake',         t: ['gf', 'v', 'df'], noList: true },
      { n: 'Mandarin Orange muffin', t: ['df', 'v', 'gf'], noList: true },
      { n: 'Peach muffin',           t: ['df', 'v', 'gf'], noList: true },
      { n: 'Vanilla muffin',         t: ['df', 'v', 'gf'], noList: true },
      { n: 'Vegan Chocolate Chip cookie', t: ['df', 'v'], noList: true },
      { n: 'Paleo Chocolate cake',  t: ['gf', 'df'], noList: true, warn: 'Contains almond flour.' },
      { n: 'Black Cocoa Oreo cake', t: [], noList: true },
      { n: 'Blueberry cake',        t: [], noList: true },
      { n: 'Triple Chocolate cake', t: [], noList: true },
      { n: 'Keto Carrot cake',      t: ['gf'], noList: true },
      { n: 'Keto Black Cocoa cake', t: ['gf'], noList: true },
      { n: 'Keto Puffs',            t: ['kf'], noList: true },
      { n: 'Keto cheesecake: Blueberry',    t: ['kf', 'gf'], noList: true },
      { n: 'Keto cheesecake: Neapolitan',   t: ['kf', 'gf'], noList: true },
      { n: 'Keto cheesecake: Birthday Cake', t: ['kf', 'gf'], noList: true },
      { n: 'Keto cheesecake: Chocolate PB Cup', t: ['kf', 'gf'], noList: true },
      { n: 'Keto cheesecake: Strawberry',   t: ['kf', 'gf'], noList: true },
      { n: 'Keto cheesecake: Turtle',       t: ['kf', 'gf'], noList: true },
      { n: 'Keto cheesecake: Mocha',        t: ['kf', 'gf'], noList: true },
      { n: 'Half Hill Farm Kombucha', t: [], noList: true, warn: 'Organically grown ingredients.' },
      { n: 'Half Hill Farm Kefir',    t: [], noList: true, warn: 'Organically grown ingredients.' },
      { n: 'Zevia sodas and energy drinks', t: [], noList: true }
    ]
  }
];

/* Flavours orderable as a whole cake — from /specialorders.
   `noCup` reproduces that page's asterisk: "Flavor not available as cupcakes". */
const ORDER_FLAVOURS = [
  { n: 'Apple Spice', t: [] }, { n: 'Banana', t: [] }, { n: 'Black Cocoa', t: [] },
  { n: 'Carrot', t: [] }, { n: 'Coconut', t: [], noCup: true }, { n: 'Blueberry', t: [] },
  { n: 'Double Chocolate', t: [] }, { n: 'Lemon Citrus', t: ['gf'] }, { n: 'Red Velvet', t: [] },
  { n: 'Strawberry', t: ['gf'] }, { n: 'Vanilla', t: ['gf', 'v'] },
  { n: 'Mandarin Orange', t: ['gf', 'v'] }, { n: 'Peach', t: ['gf', 'v'] },
  { n: 'Raisin War', t: ['v'], noCup: true },
  { n: 'Keto Carrot', t: ['gf'] }, { n: 'Keto Black Cocoa', t: ['gf'] }
];

const LABEL = { df: 'DF', gf: 'GF', kf: 'KF', v: 'V' };
const FULL  = { df: 'Dairy free', gf: 'Gluten free', kf: 'Keto friendly', v: 'Vegan' };

const $  = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* Marks the defining ingredient inside the list, without breaking
   the verbatim text — the mark is presentational only. */
function markKey(list, key) {
  const safe = esc(list);
  if (!key) return safe;
  const k = esc(key);
  const at = safe.indexOf(k);
  if (at < 0) return safe;
  return safe.slice(0, at) + '<b class="k">' + k + '</b>' + safe.slice(at + k.length);
}

/* The source marks organic ingredients with a bare asterisk and
   explains it once, far away, in a legend. Someone scanning
   "Carrots*" has to go and find that. Wrapping it in <abbr> gives the
   glyph a real title and semantics, so the meaning travels with it.
   Runs after markKey, on HTML: safe, because no tag it produces
   contains an asterisk. */
function organic(html) {
  return html.replace(/\*/g, '<abbr class="org" title="Organic">*</abbr>');
}

function tagHTML(tags) {
  if (!tags.length) return '';
  return '<span class="tags">' + tags.map(t =>
    `<span class="tag" title="${FULL[t]}">${LABEL[t]}</span>`).join('') + '</span>';
}

/* ── Render the document ──────────────────────────────────────── */
function renderDoc() {
  const host = $('#docBody');
  if (!host) return;
  let id = 0;
  host.innerHTML = CATALOGUE.map(group => {
    const rows = group.items.map(it => {
      id++;
      const pid = 'ing-' + id;
      return `
      <div class="row" data-tags="${it.t.join(' ')}">
        <h4 class="row-head">
          <button type="button" class="row-btn" aria-expanded="false" aria-controls="${pid}">
            <span class="row-name">${esc(it.n)}</span>
            ${tagHTML(it.t)}
            <span class="row-plus" aria-hidden="true"></span>
          </button>
        </h4>
        <div class="row-panel" id="${pid}" hidden>
          <div class="row-panel-in">
            ${it.noList
              ? `<p class="ing no-list">No ingredient list is published for this one. Call
                   <a href="tel:+16155806757">(615)&nbsp;580-6757</a> and ask.</p>`
              : `<p class="ing"><span class="ing-lab">Ingredients</span> ${organic(markKey(it.i, it.k))}</p>`}
            ${it.f ? `<p class="ing"><span class="ing-lab">Frosting</span> ${organic(esc(it.f))}</p>` : ''}
            ${it.warn ? `<p class="ing warn-note">${esc(it.warn)}</p>` : ''}
          </div>
        </div>
      </div>`;
    }).join('');
    return `
      <section class="group" data-group>
        <h3 class="group-head">${esc(group.cat)} <span class="group-n">${group.items.length}</span></h3>
        ${group.note ? `<p class="group-note">${esc(group.note)}</p>` : ''}
        <div class="rows">${rows}</div>
      </section>`;
  }).join('');

  host.addEventListener('click', e => {
    const btn = e.target.closest('.row-btn');
    if (!btn) return;
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (panel) setPanel(panel, !open);
  });
}

/* ── Collapse helper ──────────────────────────────────────────────
   `hidden` keeps the collapsed content out of the a11y tree and makes
   the no-JS case correct, but it also kills the transition. So it is
   removed one frame before opening, and restored only once the
   collapse has actually finished. Re-entrant: a click during either
   phase retargets rather than restarting, because the transition is
   on a property, not a keyframe set. */
function setPanel(panel, open) {
  clearTimeout(panel._t);
  if (open) {
    panel.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.add('is-open')));
  } else {
    panel.classList.remove('is-open');
    const ms = msOf(panel, '--move-panel-out');
    if (!ms) { panel.hidden = true; return; }
    panel._t = setTimeout(() => { if (!panel.classList.contains('is-open')) panel.hidden = true; }, ms + 40);
  }
}

/* Reads a duration token off the element so JS never hard-codes a
   number the stylesheet owns. Returns ms. */
function msOf(el, prop) {
  const v = getComputedStyle(el).getPropertyValue(prop).trim();
  if (!v) return 0;
  return v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000;
}

/* ── Filter ───────────────────────────────────────────────────── */
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');

/* Layout animation (FLIP).
   Filtering used to teleport every surviving row to a new position.
   Measure where the rows are, let the caller mutate the DOM, then
   invert the difference and play it out, so rows that stay visible
   travel to their new home instead of jumping.

   Interruption: the "first" read happens while any previous animation
   is still running, and getBoundingClientRect() already includes the
   in-flight transform. So a rapid second click measures the real
   on-screen position and retargets from there rather than snapping. */
function flip(container, mutate) {
  const rows = $$('.row', container);
  if (REDUCED.matches || !rows.length || typeof rows[0].animate !== 'function') {
    mutate();
    return;
  }

  const dur  = msOf(document.documentElement, '--move-flip') || 240;
  const ease = getComputedStyle(document.documentElement).getPropertyValue('--ease-out').trim()
               || 'cubic-bezier(0.23, 1, 0.32, 1)';

  /* A row inside a collapsed group is display:none via its parent, so
     its own class says nothing. getBoundingClientRect() returns all
     zeros there, which would otherwise produce a garbage offset. */
  const visible = r => r.offsetParent !== null || r.getClientRects().length > 0;

  const first = new Map();
  rows.forEach(r => {
    if (visible(r)) first.set(r, r.getBoundingClientRect().top);
  });

  mutate();

  rows.forEach(r => {
    r.getAnimations().forEach(a => { if (a.transitionProperty !== 'opacity') a.cancel(); });
  });

  rows.forEach(r => {
    if (!visible(r)) return;
    const was = first.get(r);
    const now = r.getBoundingClientRect().top;

    if (was === undefined) {
      /* Entering: it had no previous position, so there is nothing to
         travel from. Fade it up rather than sliding it from nowhere. */
      r.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: ease });
      return;
    }
    const dy = was - now;
    if (!dy) return;
    r.animate(
      [{ transform: `translateY(${dy}px)` }, { transform: 'translateY(0)' }],
      { duration: dur, easing: ease }
    );
  });
}

/* The full document runs to nine categories, which is a lot to land
   on. Only the first is shown until asked for; the rest stay in the
   DOM so filtering and Cmd+F still reach them the moment they are
   revealed. Deliberately not animated: the motion budget is closed
   at three moments. */
const GROUP_LIMIT = 1;
let groupsExpanded = false;

function applyGroupLimit() {
  const btn = $('#showMore');
  const all = $$('#docBody [data-group]');

  /* Clear every group first. Without this, a group clipped under one
     filter keeps the class after a different filter hides it, and the
     stale class then poisons the category count. */
  all.forEach(g => g.classList.remove('is-clipped'));

  const matching = all.filter(g => !g.classList.contains('is-out'));
  matching.forEach((g, i) => {
    if (!groupsExpanded && i >= GROUP_LIMIT) g.classList.add('is-clipped');
  });

  const rest = Math.max(0, matching.length - GROUP_LIMIT);
  if (btn) {
    btn.hidden = !rest;
    btn.setAttribute('aria-expanded', String(groupsExpanded && !!rest));
    btn.textContent = groupsExpanded
      ? 'Show fewer categories'
      : `Show ${rest} more ${rest === 1 ? 'category' : 'categories'}`;
  }
  return { matching: matching.length, rest };
}

function initFilter() {
  const chips = $$('.chip');
  const note  = $('#filterNote');
  const body  = $('#docBody');
  const more  = $('#showMore');
  if (!chips.length) return;

  function apply(f, animate) {
    let shown = 0;
    let groupInfo = { matching: 0, rest: 0 };
    const mutate = () => {
      $$('#docBody .row').forEach(row => {
        const tags = (row.dataset.tags || '').split(' ').filter(Boolean);
        const hit  = f === 'all' || tags.includes(f);
        row.classList.toggle('is-out', !hit);
        if (hit) shown++;
      });
      $$('#docBody [data-group]').forEach(g => {
        const any = $$('.row', g).some(r => !r.classList.contains('is-out'));
        g.classList.toggle('is-out', !any);
      });
      groupInfo = applyGroupLimit();
    };

    if (animate && body) flip(body, mutate); else mutate();

    if (note) {
      const base = f === 'all'
        ? `Showing all ${shown} items`
        : `Showing ${shown} ${FULL[f].toLowerCase()} ${shown === 1 ? 'item' : 'items'}`;
      const n = groupInfo.matching;
      note.textContent = n > 1 ? `${base}, across ${n} categories.` : `${base}.`;
    }
  }

  if (more) {
    more.addEventListener('click', () => {
      const wasCollapsed = !groupsExpanded;
      const wasVisible = new Set($$('#docBody [data-group]')
        .filter(g => !g.classList.contains('is-out') && !g.classList.contains('is-clipped')));
      groupsExpanded = !groupsExpanded;
      applyGroupLimit();
      if (wasCollapsed) markJustShown(wasVisible);
      const active = $('.chip.is-on');
      apply(active ? active.dataset.f : 'all', false);
      if (!groupsExpanded) {
        /* Collapsing can leave the reader far below the list. Put the
           button back where they can see it. */
        more.scrollIntoView({ block: 'center', behavior: 'auto' });
      }
      more.focus();
    });
  }

  chips.forEach(c => c.addEventListener('click', () => {
    chips.forEach(o => { o.classList.toggle('is-on', o === c); o.setAttribute('aria-pressed', String(o === c)); });
    apply(c.dataset.f, true);
  }));
  apply('all', false);   /* first paint must not animate */
}

/* ── Order flavours ───────────────────────────────────────────── */
function renderFlavours() {
  const host = $('#orderFlavours');
  if (!host) return;
  host.innerHTML = ORDER_FLAVOURS.map(f =>
    `<li>${esc(f.n)}${tagHTML(f.t)}${f.noCup ? '<span class="nocup" title="Flavor not available as cupcakes">cake only</span>' : ''}</li>`
  ).join('');
}

/* ── Hours + open state ───────────────────────────────────────── */
function fmt(min) {
  const h24 = Math.floor(min / 60), m = min % 60;
  const h = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h}${m ? ':' + String(m).padStart(2, '0') : ''}${h24 < 12 ? 'am' : 'pm'}`;
}

/* Read "now" in the bakery's own timezone, not the visitor's. */
function bakeryNow() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false
  }).formatToParts(new Date());
  const get = t => parts.find(p => p.type === t).value;
  const idx = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[get('weekday')];
  return { day: idx, min: (+get('hour') % 24) * 60 + (+get('minute')) };
}

function renderHours() {
  const body = $('#hoursBody');
  const now  = bakeryNow();
  if (body) {
    body.innerHTML = DAYS.map((d, i) => {
      const h = HOURS[i];
      return `<tr${i === now.day ? ' class="is-today"' : ''}>
        <th scope="row">${d}${i === now.day ? '<span class="today-mark"> today</span>' : ''}</th>
        <td>${h ? `${fmt(h[0])} &ndash; ${fmt(h[1])}` : 'Closed'}</td></tr>`;
    }).join('');
  }

  const wrap = $('#openStatus'), txt = $('#openText');
  if (!wrap || !txt) return;
  const today = HOURS[now.day];
  const open  = !!today && now.min >= today[0] && now.min < today[1];

  let msg;
  if (open) {
    msg = `Open now until ${fmt(today[1])}`;
  } else {
    let n = 1, next = null;
    while (n <= 7) { const d = (now.day + n) % 7; if (HOURS[d]) { next = { d, h: HOURS[d] }; break; } n++; }
    if (today && now.min < today[0]) msg = `Closed &middot; opens ${fmt(today[0])} today`;
    else if (next) msg = `Closed &middot; opens ${fmt(next.h[0])} ${n === 1 ? 'tomorrow' : DAYS[next.d]}`;
    else msg = 'Closed';
  }
  txt.innerHTML = msg;
  wrap.dataset.open = String(open);
  wrap.removeAttribute('data-empty');
}

/* ── Mobile nav ───────────────────────────────────────────────── */
function initNav() {
  const btn = $('#burger'), nav = $('#mobileNav');
  if (!btn || !nav) return;
  /* Same hidden-lifecycle as the ingredient panels, so the menu grows
     from the burger and leaves the same way instead of popping. */
  let t;
  const set = on => {
    btn.setAttribute('aria-expanded', String(on));
    document.body.classList.toggle('nav-open', on);
    clearTimeout(t);
    if (on) {
      nav.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => nav.classList.add('is-open')));
    } else {
      nav.classList.remove('is-open');
      const ms = msOf(nav, '--move-nav-out');
      if (!ms) { nav.hidden = true; return; }
      t = setTimeout(() => { if (!nav.classList.contains('is-open')) nav.hidden = true; }, ms + 40);
    }
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); }
  });
}

/* ── Contact form ─────────────────────────────────────────────── */
function initForm() {
  const form = $('#contactForm');
  if (!form) return;
  const status = $('#cf-status');
  const submit = $('#cf-submit');

  const rules = {
    name:    v => v.trim() ? '' : 'Please tell us your name.',
    email:   v => !v.trim() ? 'Please add an email so we can reply.'
                : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'That email address is missing something. Check for a typo.',
    message: v => v.trim().length >= 4 ? '' : 'Please write a short message.'
  };

  function check(field, show) {
    const el  = form.elements[field];
    const err = $('#cf-' + (field === 'message' ? 'msg' : field) + '-err');
    const msg = rules[field](el.value);
    if (show) {
      el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      el.classList.toggle('is-bad', !!msg);
      if (err) { err.textContent = msg; err.hidden = !msg; }
    }
    return !msg;
  }

  Object.keys(rules).forEach(f => {
    const el = form.elements[f];
    el.addEventListener('blur',  () => check(f, true));
    el.addEventListener('input', () => { if (el.classList.contains('is-bad')) check(f, true); });
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    status.className = 'form-status';
    const ok = Object.keys(rules).map(f => check(f, true)).every(Boolean);
    if (!ok) {
      status.textContent = 'Please fix the fields marked above.';
      status.classList.add('is-err');
      const bad = $('.is-bad', form);
      if (bad) bad.focus();
      return;
    }

    const data = {
      name:    form.elements.name.value.trim(),
      email:   form.elements.email.value.trim(),
      message: form.elements.message.value.trim()
    };

    form.classList.add('is-busy');
    submit.disabled = true;
    status.textContent = 'Sending…';

    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        status.textContent = 'Thank you. Your message is on its way and we will reply as soon as we can.';
        status.classList.add('is-ok');
        form.reset();
      } else {
        /* No backend configured: hand off to the visitor's mail client
           with everything already filled in. This genuinely sends. */
        const subject = encodeURIComponent(`Website enquiry from ${data.name}`);
        const body    = encodeURIComponent(`${data.message}\n\nFrom: ${data.name}\n${data.email}`);
        window.location.href = `mailto:${BAKERY_EMAIL}?subject=${subject}&body=${body}`;
        status.innerHTML = `Your email app should now be open with the message ready to send. If nothing happened, email us directly at <a href="mailto:${BAKERY_EMAIL}">${BAKERY_EMAIL}</a>.`;
        status.classList.add('is-ok');
      }
    } catch (err) {
      status.innerHTML = `That did not go through. Please call <a href="tel:+16155806757">(615)&nbsp;580-6757</a> or email <a href="mailto:${BAKERY_EMAIL}">${BAKERY_EMAIL}</a>.`;
      status.classList.add('is-err');
    } finally {
      form.classList.remove('is-busy');
      submit.disabled = false;
    }
  });
}


/* ── Moment 6: stagger the groups the button just revealed ─────
   Only the ones that were hidden a moment ago get the class, so the
   category already on screen never re-animates. The class is removed
   once it has played, otherwise re-expanding would do nothing. */
function markJustShown(wasVisible) {
  if (REDUCED.matches) return;
  $$('#docBody [data-group]').forEach(g => {
    if (g.classList.contains('is-out') || g.classList.contains('is-clipped')) return;
    if (wasVisible.has(g)) return;          /* already on screen: leave it alone */
    g.classList.add('just-shown');
    g.addEventListener('animationend', () => g.classList.remove('just-shown'), { once: true });
  });
}

/* ── Moment 5: uncover the large photographs on arrival ────────
   The clip goes on the image, but the OBSERVER watches its figure.
   IntersectionObserver measures the clipped rect, so an element
   clipped to zero height never reports as intersecting and could
   never reveal itself. Watching the unclipped parent avoids that.

   The clip is applied by script, never in the base stylesheet, so
   with JavaScript off every photograph is simply visible. A timeout
   backstop reveals everything regardless, so no failure mode can
   leave an image permanently hidden. */
function initReveal() {
  if (REDUCED.matches || !('IntersectionObserver' in window)) return;

  const figures = $$('.grain-band, .visit-shot, .story-shot, .founder-shot');
  const pairs = [];
  figures.forEach(fig => {
    const img = fig.querySelector('img');
    if (!img) return;
    img.classList.add('reveal');
    pairs.push({ fig, img });
  });
  if (!pairs.length) return;

  const show = img => img.classList.add('is-seen');

  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const hit = pairs.find(p => p.fig === e.target);
      if (hit) show(hit.img);
      obs.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });

  pairs.forEach(p => io.observe(p.fig));

  /* Backstop: whatever happens, nothing stays hidden. */
  setTimeout(() => pairs.forEach(p => show(p.img)), 4000);
}


/* ── Moment 7: the filter's active block travels ───────────────
   A single element is parked at the first chip's size, then moved
   and scaled onto whichever chip is active. Transform only, so it
   stays on the compositor, and it re-measures on resize because the
   chips wrap to two rows on a phone. */
function initChipIndicator() {
  const wrap = $('.filters');
  const ind  = $('#chipInd');
  if (!wrap || !ind) return;

  let base = null;

  function place(chip, animate) {
    if (!chip) return;
    const w = wrap.getBoundingClientRect();
    const c = chip.getBoundingClientRect();
    if (!base) base = { w: c.width, h: c.height };
    if (!animate) ind.style.transition = 'none';
    ind.style.width  = base.w + 'px';
    ind.style.height = base.h + 'px';
    ind.style.transform =
      `translate(${c.left - w.left}px, ${c.top - w.top}px) scale(${c.width / base.w}, ${c.height / base.h})`;
    ind.classList.add('is-ready');
    if (!animate) { void ind.offsetWidth; ind.style.transition = ''; }
  }

  const active = () => $('.chip.is-on', wrap);
  requestAnimationFrame(() => place(active(), false));
  wrap.addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (chip) place(chip, true);
  });

  let t;
  window.addEventListener('resize', () => {
    clearTimeout(t);
    t = setTimeout(() => { base = null; place(active(), false); }, 120);
  });
  /* Chip widths shift once the real face swaps in for the fallback. */
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => { base = null; place(active(), false); });
  }
}

/* ── Boot ─────────────────────────────────────────────────────── */
renderDoc();
initFilter();
renderFlavours();
renderHours();
initNav();
initForm();
initReveal();
initChipIndicator();
setInterval(renderHours, 60000);
