# Publish Taiwan 2027

Owner: this main session, using the independently authorized GitHub account ivyjoycedegracia-pixel.
Integration base: f55e7ef38340e587c6f909c8e58f9551272e5670 on main.
Candidate: feature/publish-taiwan-2027. Next checkpoint: fresh independent GPT-6.1 Sol high review of the exact base/head, then merge and anonymous deployment verification.

Outcome: anyone with a shared HTTPS link can view the daily itinerary and budget without signing in, downloading files, or depending on the Mac.

Preserve: the two reviewed standalone HTML pages, all budget calculations, 5/7-person comparisons, dates, transport disclosures and inter-page navigation. Only two Taichung nights Jan29/30; both Ximending tours remain Jan25/28; no Chiayi overnight.

Scope: publish the existing reviewed pages, add a root landing redirect and static hosting markers, enable GitHub Pages on main. Do not publish local generators, temporary files, account material, or additional spreadsheet data.

Proof: prior artifact verification passed 54 budget checks and 15 itinerary checks at 375px and 728px. Verify published file hashes against the supplied artifacts, unauthenticated HTTPS access to both pages, the landing redirect, relative navigation, budget controls, collapsed transport disclosures and the exact accepted commit.

Recovery: disable GitHub Pages or revert the publishing commit. Static site has no backend or shared editable state. No checks were configured on this newly created repository at task start.

## Clickable daily amounts

Owner: main session. Integration base: 2064b92ca92cf7007afd669338261d4ec49337be. Candidate: feature/summary-cost-breakdowns. Next checkpoint: focused interaction checks, then fresh independent GPT-6.1 Sol high review bound to the final base/head before merge.

Observable outcome: selecting any 5-person or 7-person daily amount on the summarized itinerary opens an accessible, dismissible breakdown for that exact date and group size. Show the underlying per-person costs, their original currency / quote basis, and a subtotal equal to the selected displayed amount. Preserve query-selected budget options, all prices and calculations, transport disclosures, dates, two Taichung nights, no Chiayi stay and public page URLs.

Implementation direction: use an in-page native dialog, driven by the existing calculate() model. Native buttons provide keyboard access. Verify opening both group sizes across dates, changed budget options, exact item sums, close / Escape / backdrop dismissal, focus restoration, and small-screen layout. Reuse existing full budget evidence; check the unaffected budget page for regressions from shared rendering code. Publish only the two generated HTML pages plus this review record; local generation inputs remain outside the public source change.

Focused verification: 97 initial dialog / model checks passed at 375px and 728px, plus focus restoration and 4 changed-choice cases at each width. All 22 amount buttons show the correct day, group size, line items and exact two-decimal subtotal. Shared-price division, close button, cancel/Escape handler and backdrop dismissal passed. Native modal focus behavior and small-screen bounds were checked. Five shared-budget regression checks passed, including unchanged baseline totals, option changes and reset. No prices, source budget data or travel dates changed.

## Expenses and daily itinerary tabs

Owner is the main session using the verified ivyjoycedegracia-pixel account. Integration base is 138580c3709d973cc2dbf7d46990f901108984cb. Candidate is feature/two-trip-dashboard-tabs. Next checkpoint is browser verification followed by fresh GPT-6.1 Sol high review of the exact base and head.

The public dashboard has two primary tabs, Expenses and Daily itinerary. Expenses has one traveller group selector for 5 pax, 7 pax Regular and 7 pax Senior. Preserve each group's filter and sort state, the existing budget totals and shared edits, all itinerary content, the itinerary deep link, and the separate owner-only publishing flow.

Verify both tabs, all group selections, filter and sort state, keyboard navigation, direct links, browser Back and Forward, and narrow and desktop layouts. Check the public dashboard and editor against published bytes and verify the owner-only GitHub handoff without posting an expense. The navigation change can be reverted independently of expense records.

Candidate verification used a signed-out browser with the live shared expense feed. It confirmed both primary tabs at 1280 and 375 pixels, all three group totals, the existing 11 itinerary cards and cover photo, and no horizontal overflow on mobile. Selecting Onsite kept the purchase menu open and showed ₱15,819.23 for 7 pax Regular. The group, filter and per-person sort persisted when returning from the itinerary. Home moved keyboard focus to Expenses, and Back and Forward restored their corresponding tabs.

## Confirmed seven travellers

Owner is the main session using ivyjoycedegracia-pixel. Integration base is d48dfec86722ca68fd7922d8940396f7bf2f0770. Candidate is feature/seven-traveller-dashboard. Next checkpoint is browser verification and fresh GPT-6.1 Sol high review of the exact base and head.

Expenses defaults to 7 pax Regular and offers 7 pax Senior as the only other group. New adds and edits in the editor target the two active groups. Keep the historical 5 pax workbook rows and change records available for replay, since published changes can target several groups together. Preserve the two 7 pax totals, filters, sorting, the itinerary, and owner-only publishing. This applies to the main dashboard and its editor.

Verify the public selector and both live expense totals on desktop and mobile, and verify itinerary navigation. Verify editor add and edit scopes, historical replay and an entry with an archived membership. Prepare one edit without posting it. Confirm the Pages deployment and compare its bytes to reviewed source. Reverting the dashboard change restores the group selector without changing shared expense records.

Candidate checks confirmed Regular is the default and the only alternative is Senior. Both published totals remain ₱66,477.63 and ₱57,584.43. The desktop dashboard replayed the existing Food and Snow Mountain edits, which include 5 pax targets. The 375-pixel render verified the 11 itinerary days, budget filter subtotal and view state after returning from the itinerary. An editor fixture confirmed a 5 pax-only entry cannot be selected and an older three-group entry can still be edited for both active groups without changing its archived value.

## Revised January 21 to February 1 itinerary

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 0c61fd84251729ee096f1888eeaacb5ce1a00846. Candidate is feature/revised-taiwan-trip-dates. Next checkpoint is browser verification and fresh GPT-6.1 Sol high review of the exact base and head.

The current itinerary spans 12 consecutive days from January 21 to February 1, 2027. Show both flight numbers, terminal 2 at each airport, the ticket's local times, and when online check-in opens. Keep arrival-day activities on January 21, leave January 22 open, move the outlets, Taipei 101 and dinner to January 23 as confirmed, and reserve February 1 for the return flight and airport transfer. Preserve the January 24 to 31 schedule, existing accommodation plan, and expense views. Keep the early return airport pickup time pending.

The site home and README should direct travellers to the current dashboard itinerary. Keep the earlier standalone planning pages available as references. Verify the 12 dates, weekday labels, exact public flight details, the open day and moved activities, both itinerary links, phone and desktop layouts, and both expense views. Revert the PR to restore the previous dashboard schedule and home route.

Candidate checks matched all weekdays and ticket times, verified that January 24 to 31 and the expense implementation match the integration base, and confirmed the site home opens the itinerary. Browser checks at 375 and 1100 pixels exercised the itinerary and Expenses tabs, confirmed both live expense totals and showed both flight cards without clipping.

## Live Ximending peso conversion

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 21e0ab21038dbbb0e678ae5b90aa8e6143aee5d2. Candidate is feature/live-ximending-peso-conversion. Next checkpoint is browser verification and fresh GPT-6.1 Sol high review of the exact base and head.

The 7 pax Regular Ximending row uses the NT$31,514.40 quote and the latest available daily TWD/PHP rate from Frankfurter. Show the source amount, rate date and provider, and round the converted total and the existing seven-way share up to whole pesos. Keep the extra-share note for Sharee and Kevin and the existing senior allocation. Apply the converted share to expense totals, largest costs, sorting and purchase subtotals. The editor should accept an updated NT-dollar quote for the row and explain that the peso share is calculated.

Verify the current rate and a changed-rate fixture, exact and fractional peso boundaries, provider failure with a dated saved rate, shared edits completing in either order, sorted and filtered totals on mobile and desktop, editor submissions, both group views and the published site. Reverting the PR restores the previous fixed peso estimate.

Candidate verification observed the provider rate of ₱1.9324 per NT$1 dated November 29, 2026, a ₱60,899 total, and a ₱8,700 Regular share. The live Regular budget is ₱65,340.63 and Senior is ₱55,431.43. Browser fixtures at 375 and 1100 pixels covered exact and fractional ceiling boundaries, a revised NT-dollar quote and rate arriving in both orders, the dated saved rate on failure, Agoda subtotals, numeric sorting and both group budgets. The editor rejected a PHP-only quote and built an NT-dollar scoped change without submitting it.

## Ximen Night Market on arrival night

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 11e3b7c3c1af8ae8e32e27bdf567bab05f26b47d. Candidate is feature/taiwan-dinner-plan. Next checkpoint is focused verification and fresh GPT-6.1 Sol high review.

Show dinner at Ximen Night Market at the existing 6:30 PM time on January 21. Move Mala Hotpot to January 26 after the Beitou and Yangmingshan tour, which has an open evening. Preserve the January 22 free day, all other dates and activities and both expense views. Verify the two day cards and the public itinerary link. Reverting the PR restores the previous dinner schedule.

## Shared trip checklist

Owner is the main session using ivyjoycedegracia-pixel. Integration base is af8391a713fecd073d70548c659bf67af90dbeff. Candidate is feature/shared-trip-checklist. Next checkpoint is browser and storage verification, followed by fresh GPT-6.1 Sol high review of the exact candidate.

The third dashboard tab shows a left-hand Done checkbox followed by To do, Details, POC, Payment by, Amount, and Comments. Anyone with the dashboard link can add a task, edit any field, and check or uncheck tasks without signing in. Changes persist for other visitors. Start with the trip's predeparture tasks and leave assignments and amounts open. Preserve the existing itinerary, owner-only expense changes, and direct links.

Verify desktop and phone layouts, keyboard tabs and dialog handling, creation and editing across browser sessions, completion and reopening, persistence after reload, concurrent edits, request failure and retry, and the published anonymous dashboard and store. Use an owner-authorized Google Apps Script web app for shared storage. Source rollback removes the dashboard tab while retaining stored checklist data.

Candidate checks used the anonymous Apps Script deployment to load the five initial tasks, mark and reopen a task, edit all six fields, and confirm those changes in a second unauthenticated request. The server rejected a stale edit and the original task values were restored. Browser fixtures at 375 and 1100 pixels used the same storage implementation to verify adding tasks, completion, refresh, conflict feedback, retry, and tab navigation. The earlier itinerary and expense data were compared against the integration base.

The first review found that browser Back could leave a task dialog open while its tab was hidden. A browser fixture reproduced the problem, then verified that closing the dialog on tab exit keeps the destination interactive and permits reopening the editor on return.

## Direct return from Taichung to Taipei

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 4de5086569487e6db1e1dfb4c5b129826784df4d. Candidate is feature/direct-taichung-taipei-return. Next checkpoint is focused verification and fresh GPT-6.1 Sol high review.

Remove the January 31 Chiayi campus visit and show a direct HSR return from Taichung to Taipei, then Ximending, in the existing 4 PM to 5 PM slot. Preserve the Taichung morning, lunch, two-night accommodation plan, other day cards, expenses and checklist. Verify the changed card and the public itinerary link. Reverting the PR restores the prior route text.

## Move the free day to January 31

Owner is the main session using ivyjoycedegracia-pixel. Integration base is dbcbe45fd9b7d68101bad29196551fc4e64b79b7. Candidate is feature/move-taiwan-free-day. Next checkpoint is focused verification and fresh GPT-6.1 Sol high review.

January 31 is free before the existing 4 PM to 5 PM train from Taichung to Taipei and onward to Ximending. Remove the timed sightseeing and lunch from that card. January 22 becomes a Taipei sightseeing day. Preserve the other ten day cards, dates, expense views and shared checklist. Verify the two updated dates and the public itinerary deep link. Reverting the PR restores the previous two day cards.

Use the Old Taipei plan discussed earlier as the January 22 itinerary: Longshan Temple and Bopiliao in the morning, Dihua Street and Dadaocheng in the afternoon, and The Red House in Ximending late in the afternoon.

## Checklist due dates

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 3effc1740bc4ad56bb9c001e61e3c35f74cf7329. Candidate is feature/checklist-due-dates. Next checkpoint is focused browser and storage verification, followed by fresh GPT-6.1 Sol high review.

Add an optional Due date column and date picker to the shared checklist. Travellers can set, change or clear the date in the task editor. Store a calendar date without a time zone. Show the selected date consistently on desktop and phone. Keep all existing tasks, completion states and edit permissions, and leave their dates blank unless a traveller sets one.

Verify legacy tasks and cached clients, date creation and updates, explicit clearing, invalid dates, revision conflicts, and a date displayed in different time zones. Update the existing Apps Script web app version so the checklist URL and tasks carry forward. Verify anonymous access after the dashboard goes live. Reverting the UI hides the field while the storage keeps saved dates.

Candidate storage checks covered old and new clients, existing tasks, setting, updating and clearing dates, valid leap days, invalid dates and stale revisions. Browser fixtures at 375 and 1100 pixels verified the new date picker, date display and persistence with browser defaults in Los Angeles and Manila, and preservation of completion and other fields.

## Sort the checklist by its columns

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 48fbcd0a1da58c047b849956577328796c00a2ff. Candidate is feature/sort-checklist-columns. Next checkpoint is focused browser verification and fresh GPT-6.1 Sol high review.

Provide a Sort by menu for Done, To do, Due date, Details, POC, Payment by, Amount and Comments. Support ascending, descending and the original checklist order on phone and desktop. Keep blank values last in either direction, retain task order for ties and compare amount numbers within their respective currency. Keep the current view order when travellers refresh, edit or check tasks. Sorting changes only the local view and makes no changes to shared storage.

Verify all fields, date and amount ordering, blank and tied values, active header state, original order, edit and refresh behavior, mobile bounds and the public checklist. Reverting the PR restores the prior display order.

Browser fixtures at 375 and 1100 pixels passed both directions for all eight fields. They covered numerical amounts within currencies, calendar dates, blank values, stable ties, the active header, restoring checklist order and keeping the sort after refreshing, editing a due date or completing a task. The sort itself sent no writes. Keyboard focus followed edited or completed rows after reordering.

## Keep Old Taipei and visit both amusement parks

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 8ba7e931ce25a1d721fc41bc9664204f1a7b6b0d. Candidate is feature/taiwan-theme-parks. Next checkpoint is focused verification and fresh GPT-6.1 Sol high review.

The user confirmed both amusement parks and the Old Taipei route. January 22 starts at Taipei Children's Amusement Park and then keeps Longshan Temple, Bopiliao, Dihua Street, Dadaocheng and The Red House after lunch. January 23 starts at Leofoo Village before late-afternoon Gloria Outlets, evening Taipei 101 and Ichiran dinner. The January 23 timing assumes a car transfer from Leofoo Village to Gloria Outlets.

Verify the order and timing on both day cards. Preserve the other ten dates, including the January 31 free day and train, and preserve Expenses and Checklist. Verify the public itinerary deep link. Reverting the PR restores the previous two day cards.

Candidate checks verified that only January 22 and 23 changed, all previously planned stops on those dates remain, both added parks link to the operators' hours, and January 31 still has only the return train. Browser renders at 375 and 1100 pixels confirmed the two cards and longer bilingual headings fit.

## Visit Zhang Mei Ama Farm instead of Capybara Knight

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 01fc3180b870f259b0b396ef4cb0a01c1967d38f. Candidate is feature/zhang-mei-ama-farm. Next checkpoint is focused verification and fresh GPT-6.1 Sol high review.

The user confirmed a short outdoor stop at the Chiang Kai-shek Memorial Hall grounds on January 24, followed by Zhang Mei Ama Farm in Sanxing, Yilan, by private van in place of Capybara Knight. Lunch is in Yilan. Keep Taipei Zoo, Maokong Gondola and Ningxia Night Market in that order later in the day. Show approximate arrival times where the drive affects timing. Use the zoo entrance gondola station. Preserve the other eleven days, both expense views and the checklist.

Verify the itinerary order and published day card. The official memorial grounds open at 5 AM, the interior opens at 9 AM, and Taipei Zoo posts 4 PM as last entry. Farm time and road travel are planning targets. Reverting the PR restores the original January 24 day card.

Source checks confirmed exactly one day card changed and the new stops appear in the confirmed order. Browser renders at 375 and 1100 pixels verified the new times and card bounds, the January 22 and 23 amusement parks and the January 31 free day.

## January 31 Taipei city day

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 243e2697ff7dddecc683d393955314b4b45ce4b5. Candidate is feature/zhongshan-taipei-city-day. Next checkpoint is focused verification and fresh GPT-6.1 Sol high review.

The user chose January 31 with a morning HSR trip. Start around 7 AM from the Taichung hotel and take an early train to Taipei. Plan luggage drop in Ximending, then visit Zhongshan Park at Sun Yat-sen Memorial Hall, Chiang Kai-shek Memorial Hall, Taipei City Hall and Taipei 101 in that order. Add lunch on Yongkang Street and an optional 44 South Village stop near Taipei 101. Show sightseeing times as planning targets and leave the exact HSR departure pending.

Move the Taipei 101 visit from January 23 and the memorial visit from January 24. Keep Leofoo Village, Gloria Outlets and Ichiran on January 23. Keep the original January 24 van departure and go directly to the Yilan farm. Preserve the remaining nine day cards and the checklist and expense features. Verify the public itinerary and mobile and desktop card bounds. Reverting the PR restores the previous three day cards.

The Sun Yat-sen Memorial Hall operator lists the Zhongshan Park grounds as open during hall renovations. The Chiang Kai-shek Memorial Hall and Taipei 101 operators list opening times compatible with the proposed visits. Source checks confirmed only January 23, 24 and 31 changed. Browser renders at 375 and 1100 pixels verified the city-day order, revised cards and early travel text.

## Replace the itinerary with the 12-day Leofoo and Capybara Knight plan

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 0747713a0fa77c6e1eed95f91d81527f939be7a3. Candidate is feature/leofoo-capybara-itinerary. Next checkpoint is focused verification and fresh GPT-6.1 Sol high review.

The user chose to replace every day card with their revised 12-day plan, including the new group tour dates and one Taichung night. Jan 21 adds an evening Longshan Temple visit. Jan 22 is the Taipei day tour, ordered west to east and ending at Taipei 101 and Ichiran. Jan 23 is a full Leofoo Village day. Jan 24 is Taipei Zoo, Maokong Gondola, Taipei Children's Amusement Park and Shilin Night Market. North Coast moves to Jan 25, Snow Mountain with Mala Hotpot to Jan 26, Beitou and Yangmingshan to Jan 27, Taichung and Monster Village to Jan 28, Alishan with an evening HSR return to Jan 29, Wulai to Jan 30, and Capybara Knight, Dihua Street and shopping to Jan 31. Zhang Mei Ama Farm, Gloria Outlets, the Jan 31 Taipei city day and the second Taichung night are removed from the itinerary.

Preserve both flights, the Easy Card errand, the existing tour stop lists and photos on their new dates, the predeparture list, Expenses and Checklist. Expense rows are workbook data and are unchanged, including the two-night Taichung hotel row. Verify 12 cards, dates and weekdays, phone and desktop card bounds and the public itinerary link. Reverting the PR restores the previous day cards.

## Easy Card reminder before Longshan Temple

Owner is the main session using ivyjoycedegracia-pixel. Integration base is e4237b008d698cf6cebdc872f3d4e42f2e80cf2c. Candidate is feature/easy-card-reminder. Next checkpoint is fresh GPT-6.1 Sol high review.

Remove the timed 5:45 PM Easy Card item from Jan 21. Show "Reminder: buy Easy Card and load 1000 before going." on the 6 PM Longshan Temple entry. Preserve the other Jan 21 items, the other day cards, Expenses and Checklist. Verify the Jan 21 card at phone width. Reverting the PR restores the timed item.

## Leofoo Village route note

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 8b1d67f1d8a80bc7a186f79d0e722ab106dc29e6. Candidate is feature/leofoo-bus-5350. Next checkpoint is fresh GPT-6.1 Sol high review.

On the Jan 23 8 AM "Leave the hotel" entry, replace the route note with "Ride the Blue Line to Zhongxiao Dunhua, then ride bus 5350." as the user specified. Preserve everything else. Reverting the PR restores the previous note.

## Remove the Checklist tab

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 2872a5e79e1e599f4269687684b15a90c6b21182. Candidate is feature/remove-checklist-tab. Next checkpoint is browser verification and fresh GPT-6.1 Sol high review.

The user asked to remove the Checklist tab. The dashboard shows only Expenses and Daily itinerary, in a two-column tab bar. Remove the checklist panel, its stylesheet and script, and the README link. An old #checklist link opens Expenses. Keep checklist/Code.gs and the Apps Script deployment with its stored tasks; disabling that deployment needs the owner's Google account and is outside this change. Preserve Expenses, the itinerary, shared edits and keyboard tab switching. Reverting the PR restores the tab.

## Private Yangmingshan and North Coast tour on January 25

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 1a4def0e2cdc8dca0182c83e64662369d10ea9a4. Candidate is feature/private-north-coast-tour. Next checkpoint is fresh GPT-6.1 Sol high review.

Show the Jan 25 card as the private Yangmingshan with North Coast tour from the user's flyer: 10 AM to 8 PM, maximum 8 travellers, pick-up and drop-off at Ximen Station Exit 6, entrance fees and meals not included. Stops in order: Qingtiangang Grassland, Tiaoshi Bus Stop, Yehliu Geopark (NT$120 entrance), lunch at Jiufen Old Street, Shifen Lantern (NT$200 to 250 per lantern) and Jiufen Old Street. Keep the Yehliu photo and every other card. The matching expense row was updated through the owner-authored edit trail in issue #62. Reverting the PR restores the previous card.

## Private Nantou tour on January 26

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 5cfec2b1ea3e70da8a2023ec7eb1ed90c3a7a514. Candidate is feature/private-nantou-tour. Next checkpoint is fresh GPT-6.1 Sol high review.

Show the Jan 26 Snow Mountain card as the private Nantou tour from the user's flyer: 6:30 AM to 6:30 PM, maximum 8 travellers, pick-up and drop-off at Ximen Station Exit 6, entrance fees and meals not included. Stops in order with stays: Old England (30 minutes), Qingjing Farm (1 hour, NT$270 adult or NT$130 kids and seniors), lunch, Hehuanshan (40 minutes) and Swiss Garden (40 minutes, NT$120). Keep the photo, the Mala Hotpot dinner and every other card. The matching expense row was updated through the owner-authored edit trail in issue #64. Reverting the PR restores the previous card.

## Paid by and Actual payment on Expenses

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 316358d2a76c1ef6527f04c52dbba4c1d2e2a87b. Candidate is feature/expense-paid-by-actual. Next checkpoint is fresh GPT-6.1 Sol high review.

The user asked for Paid by and Actual payment columns on Expenses. Actual payment is a per-person peso amount, matching the Per person column. Each group summary shows Paid so far, the sum of actual payments, and Still to pay, the total per person minus the budgeted amounts of rows that have an actual payment. Both fields are optional, editable per tab in the admin editor, and recorded through the existing owner-authored edit trail.

Records gain two optional fields after Per person. Earlier five-field records stay valid, and a later edit that omits the new fields keeps any recorded payment. Table rows keep the workbook note at index 5, so the new values sit at 6 and 7; the NT dollar conversion keeps them. On phones the two columns become labelled lines under the details, like Total / offer and Where to buy. Both columns sort and appear in the compact sort menu. Preserve totals, filters, the shared Wulai fare, the itinerary and existing records. Reverting the PR hides the columns; any payment records remain in the trail and older clients ignore them.

## Private Alishan tour on January 29

Owner is the main session using ivyjoycedegracia-pixel. Integration base is f12200486883f321e248c2e52030b127f1ed62b9. Candidate is feature/private-alishan-tour. Next checkpoint is fresh GPT-6.1 Sol high review.

Show the Jan 29 Alishan activity as a private tour by Taiwan Travel Made Easy with pick-up and drop-off in Taichung, keeping the 8 AM to 7 PM time, the morning check-out and the evening HSR. The matching expense row (NT$10,000 private tour, Taiwan Travel Made Easy) was updated through the owner-authored edit trail in issue #74. Reverting the PR restores the previous wording.

## Return the pocket WiFi on February 1

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 58a34f5844bb244fcb786bb6391c440c26de58b4. Candidate is feature/return-pocket-wifi. Next checkpoint is fresh GPT-6.1 Sol high review.

Add a step to the Feb 1 card between leaving for the airport and the 6:55 AM flight: return the 2 pocket WiFi units at Taoyuan Terminal 2 before immigration, with a note to check counter hours or the drop box because the return is early. Preserve the other Feb 1 items and every other card. Reverting the PR removes the step.

## Claim the pocket WiFi on January 21

Owner is the main session using ivyjoycedegracia-pixel. Integration base is b4ed6301a1595f0c5e4dbfdc58dbaf7d71373841. Candidate is feature/claim-pocket-wifi. Next checkpoint is fresh GPT-6.1 Sol high review.

Add a step to the Jan 21 card right after the 2 PM Taiwan Immigration: claim the 2 pocket WiFi units at Taoyuan Terminal 2, with a reminder to ask how to return them before the 6:55 AM flight on Feb 1. Preserve the other Jan 21 items and every other card. Reverting the PR removes the step.

## Taichung share note for one Hotel Hesper night

Owner is the main session using ivyjoycedegracia-pixel. Integration base is faef73c7cd2b84c16a8792368bd3b5daffd8432b. Candidate is fix/taichung-share-note. Next checkpoint is fresh GPT-6.1 Sol high review.

The user changed Taichung lodging to 1 night in 2 quadruple rooms at Hotel Hesper for ₱9,897 in total, published for 7 pax Regular in issue #79 (₱1,414 per person, ₱9,897 / 7 rounded up). Sharee and Kevin still each pay one extra share. The row note is part of the workbook snapshot and cannot be changed through the edit trail, so change only that note from 2017.20 to 1414. Row IDs use the item and details only, so the published edit still applies. Reverting the PR restores the previous note.

## Consolidate the Easy Card rows

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 4611979aff4a55519fd293bd3faec2e5f25b0b40. Candidate is fix/consolidate-easy-card. Next checkpoint is fresh GPT-6.1 Sol high review.

The user asked for one Easy Card row: NT$100 for the card plus NT$1,000 load, bought at a convenience store. Issue #81 changed the Easycard row in 7 pax Regular and Senior to NT$1,100 and ₱2,126 per person (₱1.9322 per NT$1, rounded up). Edit records cannot remove workbook rows, so remove the "Easy Card additional Load" row from the Regular and Senior workbook snapshots and subtract its original ₱1,200 from each cached total, so the projected total drops by the row's current ₱1,980. The archived 5 pax table is unchanged. Earlier records that targeted the removed row (#8, #9, #69, #70) are withdrawn as superseded. Reverting the PR restores the row.

## Rename the Expenses amount columns

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 542f0912a2668168c96122a6a81c5efbb51a13ea. Candidate is feature/rename-amount-columns. Next checkpoint is fresh GPT-6.1 Sol high review.

Rename the Expenses column "Per person" to "Estimated amount" and "Actual payment" to "Actual amount", including the phone label, the sort menu (built from the headers), the admin form labels, the edit-trail field names and the admin guidance. Values, totals, summary wording and stored records are unchanged. Reverting the PR restores the old labels.

## Edit expenses in place

Owner is the main session using ivyjoycedegracia-pixel. Integration base is e5d6b1f31b6a7e810b3ad1d679a7ef10ef167000. Candidate is feature/edit-expenses-in-place. Next checkpoint is fresh GPT-6.1 Sol high review.

The user chose owner-only editing on the Expenses page. Opening the dashboard with ?edit=1 turns on edit mode in that browser until Done editing; visitors without it see the read-only page. Edit mode shows an edit bar with Add entry and an Edit button on each row. Both open the existing admin editor in a dialog (admin page in embedded mode, preselected to the row's record and tab, or to Add entry with the current tab), so publishing, scopes, validation and the edit trail stay the same. Closing the dialog reloads shared changes, again after 15 seconds, and returns focus to the same row's Edit button. The admin page links to edit mode. The shared module now returns record IDs alongside table rows (script v7). Reverting the PR removes edit mode; records are unaffected.

## Beitou DIY half day on January 27

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 85b4a5820539e970e5bddc265cbc49c875c235e8. Candidate is feature/beitou-diy-half-day. Next checkpoint is fresh GPT-6.1 Sol high review.

Replace the Jan 27 Beitou and Yangmingshan day tour with a half-day Beitou DIY: 9 AM MRT to Xinbeitou (Blue Line to Taipei Main, Red Line to Beitou, branch to Xinbeitou), Beitou Park and the library, the free Hot Spring Museum (Tuesday to Sunday, 10 AM to 6 PM), the free Thermal Valley (9 AM to 5 PM, closed Mondays), lunch near Xinbeitou or Beitou Market, an optional soak (the NT$60 Millennium public bath was closed for renovation; a private hotel room is the alternative) and a free afternoon with optional Tamsui for sunset (Tamsui Station about 25 minutes on the Red Line; the wharf is a bus or ferry ride further). Jan 27 is a Wednesday. The expense row became Beitou DIY, free, through issue #85. Reverting the PR restores the previous card.

## Direct save for expenses

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 0a63b87f22c3cd2317a6c675c5766d9505bb776e. Candidate is feature/direct-save-expenses. Next checkpoint is fresh GPT-6.1 Sol high review.

The user chose to skip the GitHub hand-off. The editor gains a Direct save section: the owner pastes a fine-grained access token limited to taiwan-2027 with Issues read and write. The page checks it with GitHub's /user endpoint and stores it in that browser only if it belongs to the owner's account ID. With a token, Save creates the same owner-authored, labeled issue through the GitHub API (adding the label in a second call if GitHub drops it), so the record format, owner-only replay and edit trail are unchanged. In the Expenses dialog a save closes the editor and refreshes the table; errors (rejected or expired token, missing permission, wrong account, missing label, network) leave nothing published or link the created issue. Forget token restores the GitHub hand-off. The token never leaves the browser except in requests to api.github.com. Script version v8. Reverting the PR restores the hand-off; stored tokens can be revoked on GitHub.

## Remove the Beitou DIY expense row

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 7336954f4309a0e3251ddae4e63e6af111d80fe7. Candidate is fix/remove-beitou-row. Next checkpoint is fresh GPT-6.1 Sol high review.

The user asked to remove the Beitou DIY row (originally Beitou+Yanmingshan) from Expenses. Edit records cannot remove workbook rows, so remove it from the Regular and Senior workbook snapshots, subtract its original ₱1,742 from each cached total (its current projected amount is ₱0, so projected totals are unchanged), and shift mergedCostRow from 12 to 11 so the shared Wulai fare still points at the cable car row. The archived 5 pax table is unchanged. Issue #85, which targeted the removed row, is withdrawn after merge. Reverting the PR restores the row.

## Itinerary place links with photo previews

Owner is the main session using ivyjoycedegracia-pixel. Integration base is 563da49b579d0c43a74b2c6006a964bd0a7e2b6c. Candidate is feature/itinerary-spot-previews. Next checkpoint is fresh GPT-6.1 Sol high review.

The user asked for itinerary places to be links that show photos on hover. 41 places across the 12 day cards now link to a Google Maps search (the three existing official links for Sun Yat-sen Memorial Hall, Leofoo Village and Taipei Children's Amusement Park are kept). Hovering or focusing a place shows a card with a photo, name and credit; on touch screens the first tap shows the card with an Open map link and a second tap follows the link. Escape, tapping elsewhere and leaving the tab close it. Photos are openly licensed Wikimedia Commons images resized to 480 pixels in assets/spots (36 files) plus the existing Yehliu, Hehuanshan and Alishan photos, each credited in Photo credits. Old England and Anime Street have no openly licensed photo and show a note; Capybara Knight uses an illustrative capybara photo labelled as such. Reverting the PR restores plain text.
