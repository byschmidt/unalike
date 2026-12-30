# Sources

Where the numbers and stronger claims in this skill come from. Read on 30 December 2026. Anything not listed is a rule of thumb: our judgement, open to better evidence.

You do not need this file to design. Open it when someone asks "says who?", or before you repeat a number in front of a client.

## Behind the rules

| Claim | Where used | Source |
|---|---|---|
| 0.1 s feels immediate, 1 s keeps the thought, 10 s keeps attention | M4, S2, flow, motion | [Nielsen Norman Group, response times](https://www.nngroup.com/articles/response-times-3-important-limits/); [web.dev, thresholds](https://web.dev/articles/defining-core-web-vitals-thresholds) |
| Nothing under a second, outline or spinner up to ten, progress beyond | S2, motion | [NN/g, skeleton screens](https://www.nngroup.com/articles/skeleton-screens/); [Primer, loading](https://primer.style/product/ui-patterns/loading/) |
| Contrast 4.5:1 and 3:1, targets of 24px, reflow at 320px, zoom to 200%, text spacing, dragging alternatives, redundant entry | C2, X1, X2, T5, access | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) |
| Pale text on more than eight of ten home pages; six defects make up 96% of what a scanner finds | C2, access | [WebAIM Million](https://webaim.org/projects/million/), March 2026 |
| Headings are how most screen reader users search a long page | X3, access | [WebAIM, screen reader survey](https://webaim.org/projects/screenreadersurvey11/), September 2026, not a random sample |
| Keyboard patterns, names, when ARIA helps | access | [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) |
| Conventions of iPhone, iPad and Mac | access | [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) |
| Conventions of Android | access | [Material 3](https://m3.material.io/); [Android 17, resizing](https://developer.android.com/about/versions/17/changes/ff-restrictions-ignored) |
| Accessibility law in the EU and the United States | access | [Directive 2019/882](http://publications.europa.eu/resource/celex/32019L0882); [EN 301 549](https://www.etsi.org/deliver/etsi_en/301500_301599/301549/); [ADA Title II](https://www.ada.gov/title-ii-web-rule/) |
| How much longer translated labels get | access, craft | [W3C, text size in translation](https://www.w3.org/International/articles/article-text-size); widths measured by us on one product |
| Running text of 16px and more reads easier; 45 to 80 characters per line | T3, craft | [Rello and others, CHI 2016](http://pielot.org/pubs/Rello2016-Fontsize.pdf); [USWDS typography](https://designsystem.digital.gov/components/typography/); WCAG 1.4.8 |
| Fluid type stops growing with zoom when its range is too wide | craft | [Barvian, Smashing Magazine](https://www.smashingmagazine.com/2023/11/addressing-accessibility-concerns-fluid-type/) |
| White text is safe on every hue up to OKLCH lightness 0.55 | craft | computed; `scripts/color.mjs` repeats it |
| Inner radius is the outer one minus the gap | L6 | [Cloud Four, nested corners](https://cloudfour.com/thinks/the-math-behind-nesting-rounded-corners/) |
| Extra costs are the reason shoppers name most often for leaving; about eight fields are enough | J2, flow | [Baymard Institute](https://baymard.com/lists/cart-abandonment-rate), self-reported research by a vendor |
| One column, a single name field, labels that stay | X4, flow | [Baymard, multi-column forms](https://baymard.com/blog/avoid-multi-column-forms); [GOV.UK, form structure](https://www.gov.uk/service-manual/design/form-structure) |
| Errors: never early, always on submit, entries kept, summary that links | S4, flow | [GOV.UK, validation](https://design-system.service.gov.uk/patterns/validation/); [NN/g, error messages in forms](https://www.nngroup.com/articles/errors-forms-design-guidelines/) |
| The worst moment and the end shape what is remembered, and the average counts about as much | journey | [Alaybek and others, 2022](https://doi.org/10.1016/j.obhdp.2022.104149), analysis of 174 effects |
| Offers that renew by themselves: fewer subscribers after 20 months | J5 | [Miller, Sahni and Strulov-Shlain](https://marketing.wharton.upenn.edu/wp-content/uploads/2026/02/Strulov-Shlain-Avner-PAPER-Subscriptions.pdf), field experiment with a newspaper |
| Satisfaction predicts best who stays, the ease rating worst | journey | [De Haan and others, 2015](https://pure.rug.nl/ws/portalfiles/portal/17052354/In_press_version_IJRM.pdf), 93 firms |
| Repair helps satisfaction, not loyalty; apologies alone do little | journey | [De Matos and others, 2007](https://doi.org/10.1177/1094670507303012); [Halperin and others, 2021](https://doi.org/10.1093/ej/ueab062) |
| A delivery date is understood better than a delivery speed | journey | [Baymard, delivery date](https://baymard.com/research-articles/shipping-speed-vs-delivery-date) |
| What a receipt, a message and a journey map should hold | journey | [GOV.UK, emails and text messages](https://www.gov.uk/service-manual/design/sending-emails-and-text-messages); [NN/g, service blueprints](https://www.nngroup.com/articles/service-blueprints-definition/) |
| Withdrawal, cancellation and deletion rules, December 2026 | journey | [Directive 2023/2673](https://eur-lex.europa.eu/eli/dir/2023/2673/oj/eng); [UK subscription contracts](https://www.gov.uk/government/publications/subscription-contracts); [US Federal Register, March 2026](https://www.federalregister.gov/documents/2026/03/13/2026-04952/rule-concerning-the-use-of-prenotification-negative-option-plans); [Apple, account deletion](https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion) |
| Comparing several drafts at once beats polishing them one after another | direction | [Dow and others, 2010](https://hci.stanford.edu/publications/2010/parallel-prototyping/ParallelPrototyping2010-submitted.pdf), 33 people; [NN/g, parallel design](https://www.nngroup.com/articles/parallel-and-iterative-design/) |
| One recommendation instead of a menu | present | [GitLab design handbook](https://handbook.gitlab.com/handbook/upstream-studios/product-design/workflow/); [Tom Greever](https://www.oreilly.com/content/tom-greever-on-articulating-design-decisions/) |
| Principles that a sensible team could reject | build | [Clearleft, design principles](https://clearleft.com/thinking/design-principles) |
| Most rejected review findings came from the model; its severity ratings vary between runs | review | [AI and five experts, 2025](https://arxiv.org/abs/2507.02306); [repeated runs, 2025](https://arxiv.org/abs/2512.04262) |
| Undo instead of routine confirmation | F7 | [NN/g, confirmation dialogs](https://www.nngroup.com/articles/confirmation-dialog/); [Raskin, A List Apart](https://alistapart.com/article/neveruseawarning/) |
| Hidden navigation is used less | flow | [NN/g, hamburger menus](https://www.nngroup.com/articles/hamburger-menus/), data from 2016 |
| Tours are skipped and did not improve results | flow | [NN/g, onboarding tutorials](https://www.nngroup.com/articles/onboarding-tutorials/) |
| A failed list must not look like an empty one | S1, flow | [Primer, degraded experiences](https://primer.style/product/ui-patterns/degraded-experiences/) |
| Durations of 70 to 400 ms, exits shorter than entrances | M4, motion | [Carbon, motion](https://carbondesignsystem.com/elements/motion/overview/); [Atlassian, applying motion](https://atlassian.design/foundations/motion/applying-motion) |
| Text that fades in on scroll slows and annoys | M2 | [NN/g, scroll-triggered animation](https://www.nngroup.com/articles/scroll-animations/) |
| Pause control after five seconds; three flashes at most | M3, motion | WCAG 2.2.2 and 2.3.1 |
| Cropped bars mislead, also people who were taught about it | data | [Yang and others, 2021](https://doi.org/10.1016/j.jarmac.2020.10.002), five studies |
| Names on the data are read faster than a legend; position and length are read most exactly | data | [Franconeri and others, 2021](https://data.europa.eu/sites/default/files/course/1.1_ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf); [Heer and Bostock, 2010](https://homes.cs.washington.edu/~jheer/files/2010-MTurk-CHI.pdf) |
| Alignment, units, zero and missing values in tables | data | [UK Government Analysis Function, tables](https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-tables/) and [symbols](https://analysisfunction.civilservice.gov.uk/policy-store/symbols-in-tables-definitions-and-help/) |
| Selecting, editing, filtering and paging in work tables | data | [Cloudscape, table view](https://cloudscape.design/patterns/resource-management/view/table-view/); [NN/g, data tables](https://www.nngroup.com/articles/data-tables/) |
| Draw only the visible rows as the last resort | data | [GitHub Engineering, diff lines](https://github.blog/engineering/architecture-optimization/the-uphill-climb-of-making-diff-lines-performant/) |
| Colour for a state only where somebody must act; a group shows its worst member | data | [Carbon, status indicators](https://www.carbondesignsystem.com/building-blocks/core/patterns/status-indicators) |
| Hide, disable or show as read only | flow | [Cloudscape, disabled and read-only states](https://cloudscape.design/patterns/general/disabled-and-read-only-states/) |
| More than half of the viewing time goes to the first screen | flow, F12 | [NN/g, scrolling and attention](https://www.nngroup.com/articles/scrolling-and-attention/), 120 people at desktop size, 2018 |
| Publish a price or a range | flow | [NN/g, show the price](https://www.nngroup.com/articles/show-price/) |
| People have to be told that they deal with an AI, unless it is obvious | ai | [AI Act, article 50](https://eur-lex.europa.eu/eli/reg/2024/1689/oj), applies since 2 August 2026 |
| LCP 2.5 s, INP 200 ms, CLS 0.1 | build | [web.dev, Core Web Vitals](https://web.dev/articles/defining-core-web-vitals-thresholds) |
| Browser support of CSS and HTML features | build, motion | [webstatus.dev](https://webstatus.dev) |
| Design token format | build | [DTCG 2025.10](https://www.designtokens.org/tr/2025.10/format/) |
| None of 107 people connected a bare sparkle with AI | I3 | [NN/g, sparkles icon](https://www.nngroup.com/articles/ai-sparkles-icon-problem/), 2024 |
| A model that picks from its own shortlist mostly takes the first entry | direction, `draw.mjs` | [Impeccable, research notes](https://impeccable.style/research), self-reported by a tool maker |
| Choosing attributes outside the model gives more variety without losing quality | direction | [Triaridis and others, 2026](https://arxiv.org/abs/2610.21185), preprint |
| Banning a default mostly brings in the next one | direction | [Anthropic, prompting guide](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5) |
| Stated design reasons often do not reach the finished screen | direction, SKILL | [Design Theater, 2026](https://arxiv.org/abs/2607.22928) |
| Builders overrate their own work; a separate judge helps | SKILL, review | [Anthropic, harness design](https://www.anthropic.com/engineering/harness-design-long-running-apps) |
| Typefaces: weights, axes, scripts | typefaces | Google Fonts metadata, 30 December 2026 |

## Popular claims we do not repeat

They sound scientific and turn up in many design guides. The evidence is missing, thin or about something else.

| Claim | What is known |
|---|---|
| "Three clicks at most" | no data supports a limit; people mind uncertainty, not clicks ([NN/g](https://www.nngroup.com/articles/3-click-rule/)) |
| "Seven items in a menu, because of Miller" | the study is about memory; a menu stays visible |
| "Five users find 85% of the problems" | an average; random groups of five found between 55% and 99% ([Faulkner 2003](https://doi.org/10.3758/BF03195514)) |
| "Fewer options always sell more" | on average over 50 experiments the effect was close to zero; it depends on the situation ([Scheibehenne and others](https://doi.org/10.1086/651235)) |
| "Unfinished tasks are remembered better, so show progress bars" | no memory advantage found in the newer analysis ([2025](https://www.nature.com/articles/s41599-025-05000-w)) |
| "Skeletons feel faster" | small studies disagree |
| "A problem solved well makes customers more loyal than no problem" | satisfaction rises, but no effect on buying again was found |
| "Tricks always backfire" | mild ones raised sign-ups in experiments without visible anger ([2021](https://doi.org/10.1093/jla/laaa006)). The argument against them is honesty, law and what happens later |
| "Trust badges make a site trustworthy" | certified sites were more often untrustworthy than others ([Edelman](https://www.benedelman.org/publications/advsel-trust.pdf)) |
| "Keeping a customer costs five times less than winning one" | we could not find where the number comes from |
| "Dark mode is easier on the eyes" | for most people dark text on light reads better, especially small ([NN/g](https://www.nngroup.com/articles/dark-mode/)) |
| "Golden ratio", "60-30-10", one perfect type scale | no evidence for a best ratio |
| "Generated-looking pages cost trust and sales" | plausible, but we found no controlled study of interfaces. The reason to avoid the look is that nobody decided it |
| "The long dash proves that a machine wrote it" | it depends on model, version and language |

## Method

Numbers and stronger claims were checked against standards, published research and the documentation of public design systems. Where a source contradicted a rule, the rule was changed. Where sources disagree, the skill takes the choice that does least harm when it is wrong. If you know better evidence, please open an issue.
