# Landing page brief

**Offer, audience, action.** Sustainable water and solar products, installed and looked after by a local team, for communities, health facilities, farms, businesses and NGOs. The one primary action is **Request a quote**.

**Direction.** The page shows what Ever Spark does through its products, and helps people choose by the number of people they need to reach. The layout is our own and does not follow another company's site. No single supplier leads the page.

## Page outline
1. Hero with up to five photos that change every 5 seconds, and a shelf of the five product ranges
2. Product finder: pick a crowd, from a family to a city, and see what fits
3. WATA kits for surfaces, high risk areas, laundry and swimming pools
4. Drinking water disinfection from Clara and Aqua Research, smallest to largest
5. The Ever Spark Water ATM, our own product
6. Water treatment and filtration, chosen by the problem in the water
7. Solar
8. Remote monitoring, led by early warning for machines in medium and large factories, then solar and water
9. After installation, four steps and company figures
10. Projects, statement and coverage, partners, the latest three blog articles, questions, final call to action

## How people are counted
- Litres a day divided by 20 litres each, for drinking, cooking and hygiene, then rounded down. Visitors can switch to 5 litres, for drinking only. The rule is in `lib/ranges.ts`.
- The finder shows the smallest model that is large enough, and leaves out anything more than 15 times the need. If every unit is larger than that, it shows the smallest one.
- Clara systems are counted at 12 hours of running a day.
- WATA drinking water figures use five batches a day, from the portfolio. Surface disinfectant uses six batches a day, from the WATA specification.
- Litres, models and finder choices are edited in the admin, under Products.

## Pictures
Product pictures come from the supplied specifications and portfolios. Some are small, so better ones are welcome. Some solar pictures are drawn by `scripts/draw-illustrations.mjs`, because only one real solar photo was supplied. Replace them in the admin when photos of your own solar work are ready.

The monitoring charts are cropped from the Ever Spark Monitoring user manual, which shows sample data. The factory chart is drawn as an example. Machine sensors and health scoring are offered as a pilot, because they are not finished products yet. Change the wording in `components/monitoring.tsx` and the service page when they are.

Names of organisations and people in the screenshots are left out on purpose.

## Where the brand guide and the skill file differ
- Gilroy is the brand font but it is a paid font and no licence file was supplied. The site uses Manrope, which the skill file allows. To switch, add the Gilroy files and change `--font-sans` in `app/globals.css`.
- The skill file bans ultra bold, so headings are semibold rather than the heavy weight in the guide.
- Photos come only from the company profile and brand guide pages that show real work. The generated mood images are not used.
- The skill file asks for a dark gradient heading. On the dark green hero the heading is white, so that it can be read.
