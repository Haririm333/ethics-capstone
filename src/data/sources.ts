import type { SourceRef } from './types';

export const DATA_AS_OF_LABEL = 'Data as of 2 December 2026';

export const SOURCES: SourceRef[] = [
  {
    id: 1,
    shortLabel: 'Lancet (Fuller et al., 2022)',
    citation:
      'Fuller, R., Landrigan, P. J., Balakrishnan, K., Bathan, G., Bose-O’Reilly, S., Brauer, M., et al. (2022). Pollution and health: a progress update. The Lancet Planetary Health, 6(6), e535–e547.',
    scopeNote:
      'Global premature deaths from pollution (~9 million in 2019; 1 in 6 deaths worldwide), overlapping cause breakdown (air 6.67 M, water 1.36 M, lead 0.90 M, toxic occupational 0.87 M), toxic chemical pollution death trend (0.9 M in 2000, 1.7 M in 2015, 1.8 M in 2019), US$4.6 trillion economic loss (6.2% of global output), and India air-pollution deaths (1.6 million in 2019).',
    url: 'https://www.thelancet.com/journals/lanplh/article/PIIS2542-5196(22)00090-0/fulltext',
    urlLabel: 'The Lancet Planetary Health',
  },
  {
    id: 2,
    shortLabel: 'UNEP GCO II (2019)',
    citation:
      'United Nations Environment Programme (2019). Global Chemicals Outlook II: From Legacies to Innovative Solutions.',
    scopeNote:
      'Global chemical production capacity (1.2 billion tonnes in 2000; 2.3 billion tonnes in 2017; projected to double by 2030), chemical industry value in 2017 (US$5 trillion), and Asia-Pacific projected share of global chemical sales by 2030 (more than two thirds).',
    url: 'https://www.unep.org/resources/report/global-chemicals-outlook-ii-legacies-innovative-solutions',
    urlLabel: 'UNEP Global Chemicals Outlook II',
  },
  {
    id: 3,
    shortLabel: 'UNEP & ISWA GWMO (2024)',
    citation:
      'United Nations Environment Programme and International Solid Waste Association (2024). Global Waste Management Outlook 2024: Beyond an age of waste — Turning rubbish into a resource.',
    scopeNote:
      'Municipal solid waste generation (2.1 billion tonnes in 2023; 3.8 billion tonnes projected in 2050), uncontrolled waste share (38% or 810 million tonnes in 2020; ~1.6 billion tonnes by 2050 without change), and modelled annual global cost of waste in 2020 prices (US$252 B direct and US$361 B with hidden costs in 2020; 2050 scenarios: US$640.3 B business-as-usual, US$270.2 B prevention and management, -US$108.5 B circular economy net gain).',
    url: 'https://www.unep.org/resources/global-waste-management-outlook-2024',
    urlLabel: 'UNEP Global Waste Management Outlook 2024',
  },
  {
    id: 4,
    shortLabel: 'Global E-waste Monitor (2024)',
    citation:
      'Baldé, C. P., Kuehr, R., Yamamoto, T., McDonald, R., D’Angelo, E., Althaf, S., Bel, G., Deubzer, O., Fernandez-Cubillo, E., Forti, V., Gray, V., Herat, S., Honda, S., Iattoni, G., Khetriwal, D. S., Luda di Cortemiglia, V., Lobuntsova, Y., Nnorom, I., Pralat, N., & Wagner, M. (2024). The Global E-waste Monitor 2024. International Telecommunication Union (ITU) and United Nations Institute for Training and Research (UNITAR).',
    scopeNote:
      'E-waste generated (34 Mt in 2010; 62 Mt in 2022; 82 Mt projected in 2030), formally collected and recycled (8 Mt in 2010; 13.8 Mt in 2022; 20% business-as-usual rate by 2030), 2022 recycling rates (world 22.3%, Europe 42.8%, Africa under 1%), transboundary flows (~65% of 5.1 Mt moved from high-income to lower-income countries), and >US$38 billion net benefit by 2030 at 60% recycling.',
    url: 'https://ewastemonitor.info/',
    urlLabel: 'Global E-waste Monitor',
  },
  {
    id: 5,
    shortLabel: 'Wang et al. (2020)',
    citation:
      'Wang, Z., Walker, G. W., Muir, D. C. G., & Nagatani-Yoshida, K. (2020). Toward a Global Understanding of Chemical Pollution: A First Comprehensive Analysis of National and Regional Chemical Inventories. Environmental Science & Technology, 54(5), 2575–2584.',
    scopeNote:
      'Chemicals registered on the global market (more than 350,000 vs about 100,000 twenty years earlier), ambiguous or mixtures (up to 70,000), and confidential chemical identities (50,000+). Publicly identified share (~230,000) is derived by subtraction.',
    url: 'https://pubs.acs.org/doi/10.1021/acs.est.9b06379',
    urlLabel: 'ACS Environmental Science & Technology',
  },
  {
    id: 6,
    shortLabel: 'IISD ENB (2026)',
    citation:
      'International Institute for Sustainable Development, Earth Negotiations Bulletin (2026). Summary of the First Session of the Plenary of the Intergovernmental Science-Policy Panel on Chemicals, Waste and Pollution (ISP-CWP 1), 2–6 February 2026, Geneva.',
    scopeNote:
      'First plenary session attendance (127 members, 700+ participants) and procedural outcome (rules of procedure not agreed; no report adopted).',
    url: 'https://enb.iisd.org/',
    urlLabel: 'IISD Earth Negotiations Bulletin',
  },
  {
    id: 7,
    shortLabel: 'Geneva Environment Network (2026)',
    citation:
      'Geneva Environment Network & UNEP ISP-CWP Secretariat (2026). Intergovernmental Science-Policy Panel on Chemicals, Waste and Pollution (ISP-CWP) — Meetings, Mandate, and Plenary Updates.',
    scopeNote:
      'Panel establishment (20 June 2025, Punta del Este, Uruguay), framework attributes (objective, approach, policy-relevant non-prescriptive advice, sister bodies IPCC and IPBES), Bangkok informal technical meeting (1–3 October 2026), and resumed first session in Nairobi (3–7 May 2027).',
    url: 'https://www.unep.org/isp-cwp',
    urlLabel: 'UNEP ISP-CWP Portal',
  },
  {
    id: 8,
    shortLabel: 'ARIA Database (BARPI)',
    citation:
      'French Ministry for the Ecological Transition, Bureau for Analysis of Industrial Risks and Pollutions (BARPI). ARIA Accident Database: Bhopal toxic gas release (1984).',
    scopeNote:
      'Bhopal 1984 methyl isocyanate release (~40 tonnes), exposed population (>500,000), official deaths (3,787 total; 2,259 immediate), and compensated injuries (574,366), with acknowledgement that casualty counts are disputed.',
    url: 'https://www.aria.developpement-durable.gouv.fr/?lang=en',
    urlLabel: 'BARPI ARIA Portal',
  },
  {
    id: 9,
    shortLabel: 'Japan MoE (Minamata)',
    citation:
      'Ministry of the Environment, Government of Japan. Minamata Disease: Its History and Lessons; and Minamata Convention on Mercury status records (1932–2017).',
    scopeNote:
      'Minamata timeline (1932 discharge begins, 1958 source confirmed, 1968 acknowledged and discharge stops, 2013 Convention adopted, 2017 entry into force with 153 Parties; 81 years from first discharge to treaty; 36 years of discharge; ~3,000 certified patients, many unrecognised).',
    url: 'https://www.env.go.jp/en/chemi/hs/minamata2002/',
    urlLabel: 'Ministry of the Environment, Japan',
  },
  {
    id: 10,
    shortLabel: 'Frontiers (2025)',
    citation:
      'Frontiers (2025). Science-policy interface scholarship on the 2025 ISP-CWP establishment, chemical risk governance, and engineering obligations.',
    scopeNote:
      'Academic analysis contextualising the 2025 ISP-CWP framework, precautionary engineering duty, and science-policy translation.',
    url: 'https://www.frontiersin.org/',
    urlLabel: 'Frontiers',
  },
  {
    id: 11,
    shortLabel: 'Pavoncello et al.',
    citation:
      'Pavoncello et al. Chemical risk, industrial accountability, and ethical responsibility in engineering practice.',
    scopeNote:
      'Supporting literature on engineering ethics, risk disclosure, and accountability in chemical and waste management.',
  },
];
