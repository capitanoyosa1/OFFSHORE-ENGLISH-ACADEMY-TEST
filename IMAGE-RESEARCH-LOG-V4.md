# OEA V4 — Image research log
Date: 2026-12-12
Target branch: v4-preview-staging-2026-12-12
Scope: Module 01, Lesson 01 — first five vocabulary terms.

## Acceptance rule
Do not map an image to a vocabulary term until the actual asset has been inspected, its relevance confirmed, its reuse license recorded, and the binary asset is bundled locally for offline use. A scene photo is not a substitute for an exact term image.

## Findings

| Term | Visual requirement | Candidate / source | License status | App status |
|---|---|---|---|---|
| crew rank | Merchant-vessel officer rank insignia / epaulettes | [Chief Officer rank](https://commons.wikimedia.org/wiki/File:British_Merchant_Navy_Chief_Officer_Rank.jpg) and [Master rank](https://commons.wikimedia.org/wiki/File:British_Merchant_Navy_Master_(Captain)_Rank.jpg) | Both CC BY-SA 4.0; attribution and share-alike obligations must be preserved. Insignia are British Merchant Navy examples, not universal Tidewater insignia. | Candidates identified; binaries not downloaded; not mapped |
| department assignment | Clear shipboard department assignment board or crew/deck/engine/galley organization visual | [Ship Crew List and Salaries, 1914](https://commons.wikimedia.org/wiki/File:Ship_Crew_List_and_Salaries,_1914.jpg) | CC0. Historical list of positions and salaries; does not clearly show assignment by department, so it is only a weak contextual candidate. | Not approved; not downloaded; not mapped |
| crew complement | Group photograph that clearly represents a ship's crew | [Crew of unidentified ship, 1900](https://commons.wikimedia.org/wiki/File:Crew_of_unidentified_ship,_1900_(MOHAI_7067).jpg) | Public domain status stated on Commons. Historical image; it is a crew portrait, but not a modern vessel complement. | Candidate identified; historic-context limitation; not downloaded; not mapped |
| vessel call sign | Actual ship radio call sign marked on vessel | [F52363 Indicatif radio navire VHF](https://commons.wikimedia.org/wiki/File:F52363_Indicatif_radio_navire_VHF.jpg) | Public domain, released by author. Description explicitly says the call sign is assigned to the ship's hull and painted on the wheelhouse roof. | Strong semantic match; binary not downloaded; not mapped |
| reporting line | Shipboard chain-of-command / reporting-line diagram with Master, Chief Officer and department heads | No exact, verified candidate selected | Not verified | Not downloaded; not mapped |

## Existing local asset review
- `assets/radio-vhf.jpg`: inspected; this is an illustrated character in a bridge, not a photograph of a ship's call sign or VHF equipment. Do not use for these terms.
- `assets/bridge-navigation.jpg` and `assets/engine-room.jpg`: inspected; illustrated instructor scenes, not real photographs. Keep them out of exact vocabulary mappings.
- `assets/module-photos/01_bridge-communication.jpg` and `assets/module-photos/13_team-leadership.jpg`: inspected; stylized/illustrated imagery, not suitable as exact photographic vocabulary assets.

## Current result
No new image binary has been incorporated. No vocabulary mapping was added. The visual mapper's exact-term image map remains empty so incorrect generic images cannot be shown as exact term images. The new candidate references above have been reviewed for semantic fit and license metadata, but none is marked installed or approved for use until its original file is obtained and inspected locally.

## Additional research — 2026-12-12

| Term | Additional candidate / source | Assessment | App status |
|---|---|---|---|
| crew rank | [Belgian merchant marine master epaulettes](https://commons.wikimedia.org/wiki/File:Merchant_marine_master.png); [French merchant marine chief mate epaulettes](https://commons.wikimedia.org/wiki/File:French_merchant_marine_chief_mate.png); [British Merchant Navy ranks](https://commons.wikimedia.org/wiki/Category:Rank_insignia_of_the_British_Merchant_Navy) | More directly relevant than generic naval shoulder boards. National insignia systems differ; identify each image's country in the lesson caption. The British category includes Chief Officer, Master, Second Officer, Third Officer and engineering ranks. | Candidates only; not downloaded or mapped |
| department assignment | [U.S. Navy deck department working party](https://commons.wikimedia.org/wiki/File:US_Navy_110122-N-2953W-569_Sailors_assigned_to_the_deck_department_of_the_aircraft_carrier_USS_Carl_Vinson_(CVN_70)_heave_a_line_as_the_ship_pulls.jpg) | Public domain official U.S. Navy image; clearly illustrates personnel assigned to a named deck department, but military vessel context differs from offshore merchant vessels. Suitable only if caption explicitly says "deck department example". | Candidate only; not downloaded or mapped |
| crew complement | [Officers, Engine Room Staff and Deck Crew of Tynwald, 1928](https://commons.wikimedia.org/wiki/File:Officers,_Engine_Room_Staff_and_Deck_Crew_of_Tynwald,_1928..JPG) | Public domain on Commons; photo title identifies officers, engine-room staff and deck crew. Historical image; potential example of a ship's complement across departments, but dated context must be stated. | Candidate only; not downloaded or mapped |
| vessel call sign | [F52363 Indicatif radio navire VHF](https://commons.wikimedia.org/wiki/File:F52363_Indicatif_radio_navire_VHF.jpg) | Reconfirmed: page states the ship's radio call sign is assigned to the hull and painted on the wheelhouse roof; public-domain release by photographer. | Strong candidate; original binary still not obtained; not mapped |
| reporting line | [IMO ship-board organisation chart, course presentation PDF](https://wwwcdn.imo.org/localresources/en/OurWork/Environment/Documents/Air%20pollution/M4%20Ship-board%20Energy%20Management%20-%20IMO%20TTT%20course%20presentation%20final1.pdf#page=4); [IMO ship-board organisation chart, energy management course](https://wwwcdn.imo.org/localresources/en/OurWork/Environment/Documents/Air%20pollution/M4%20energy%20management%20onboard%20final.pdf#page=8) | Directly relevant diagrams show Master, Deck Department / Chief Officer and Engine Department / Chief Engineer with reporting branches. Use as factual reference only; do not copy or bundle the IMO artwork without permission. We can create an original OEA schematic based on the generic role relationships, labelled as an example that varies by vessel/company. | Reference confirmed; original OEA graphic not yet created |

## Next implementation decision
For "department assignment" and "reporting line", a purpose-built OEA diagram may be more accurate and readable than a stock photograph. It should be an original, editable/local SVG or HTML graphic, not a traced copy of the IMO chart, and should clearly label the roles as an illustrative offshore-vessel example. No such graphic has been added yet.

## Original OEA visuals added — 2026-12-12
Two original, offline-ready SVG teaching diagrams have now been created and added to the test branch:
- `assets/terms/department-assignment.svg` — illustrates Deck, Engine and Catering departments with typical roles.
- `assets/terms/reporting-line.svg` — illustrates the Master reporting to the Chief Officer and Chief Engineer, then their teams.

These are original OEA teaching diagrams, not copied IMO artwork. Their captions explicitly state that real roles/reporting arrangements vary by vessel, manning and company SMS. Exact vocabulary mappings were added in `js/oea-visual-map.js`, and both SVG files were added to the service-worker core cache under cache version `oea-course-v4-specific-term-images-20261212c`.

The two diagrams are now installed in the repository, but browser rendering and offline behavior still require validation through the GitHub Actions preview and a mobile-device check. No external photographs have yet been downloaded and bundled.

## Further candidates and visual additions — 2026-12-12

### Crew rank
Additional merchant-marine insignia references:
- [British Merchant Navy Chief Officer epaulette](https://commons.wikimedia.org/wiki/File:British_Merchant_Navy_Chief_Officer_Rank.jpg) — CC BY-SA 4.0; author SouthcottC; attribution and share-alike apply.
- [Belgian Merchant Marine Master epaulettes](https://commons.wikimedia.org/wiki/File:Merchant_marine_master.png) — CC BY-SA 4.0.
- [French Merchant Marine Chief Mate epaulettes](https://commons.wikimedia.org/wiki/File:French_merchant_marine_chief_mate.png) — CC BY-SA 4.0.
- [British Merchant Navy Chief Engineer epaulette](https://commons.wikimedia.org/wiki/File:Chief_Engineer.jpg) — CC BY-SA 4.0.
An original OEA educational SVG, `assets/terms/crew-rank.svg`, has been added and mapped to "crew rank". It is an explicitly illustrative comparison, not a photograph or an authoritative insignia standard. Its caption warns that stripe patterns vary by flag and company.

### Crew complement
- [Merchant vessel Al Marjan crew with U.S. Navy boarding team](https://commons.wikimedia.org/wiki/File:US_Navy_071202-N-6069T-005_Crew_members_from_merchant_vessel_Al_Marjan_meet_with_a_boarding_team_from_the_U.S._Navy_dock_landing_ship_USS_Whidbey_Island_(LSD_41).jpg) — official U.S. Navy photo, public domain in the United States; includes non-crew boarding personnel, so it must not be presented as the ship's entire complement.
- [Crew of unidentified ship, 1900](https://commons.wikimedia.org/wiki/File:Crew_of_unidentified_ship,_1900_(MOHAI_7067).jpg) — historical crew portrait.
An original OEA educational SVG, `assets/terms/crew-complement.svg`, has been added and mapped. It explains the idea of a crew complement by department, not a real headcount or photograph.

### Current mapping and offline cache
The exact-term map now contains four terms: crew rank, crew complement, department assignment and reporting line. The service-worker cache version is `oea-course-v4-specific-term-images-20261212d` and includes all four SVGs.

### Still outstanding
- Vessel call sign: public-domain photo candidate is identified, but its binary has not been downloaded/bundled. No exact-term mapping has been added.
- Real photographs: no new external photo binary has yet been added to the repository. The four current visuals are original instructional diagrams.
- Browser/mobile rendering and offline validation remain outstanding.


## Crew rank — approved replacement (2026-12-12)
- Replaced the isolated epaulette diagram with a locally bundled OEA-generated crew portrait: Captain, Chief Officer, Second Officer, Third Officer and Junior Deck Officer together on a vessel deck.
- The visual includes role labels. It is an educational illustration, not an authoritative uniform/insignia standard; rank stripes can vary by flag, company and vessel.
- Intended stripe guide for the lesson: Captain 4; Chief Officer 3; Second Officer 2; Third Officer 2; Junior Deck Officer 1.
- Asset: `assets/terms/crew-rank-officers.jpg` (JPEG, optimized for offline use).
- Mapped only to the exact vocabulary key `crew rank`; no generic rank fallback was added.
- Service worker precache list and cache version updated.
