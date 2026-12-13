type Speaker = 'Keynes' | 'Roosevelt' | 'Reagan' | 'Laffer'
type Line = [Speaker, string]
type Exchange = [Line, Line]
type Round = {
  country: string
  flag: string
  id: string
  center: [number, number]
  years: string
  topic: string
  opening: string
  exchanges: Exchange[]
  context: string
  sources: [string, string][]
}

export const rounds: Round[] = [
  {
    country: 'United Kingdom', flag: '🇬🇧', id: '826', center: [-2.5, 54], years: '1979–1990',
    topic: 'Thatcher’s Britain',
    opening: 'Go on, Ronnie. Tell us how Margaret Thatcher worked her magic. Do remember the people who lost their jobs.',
    exchanges: [
      [
        ['Reagan', 'Margaret Thatcher turned Britain loose. Growth topped 5% two years running! How’s that for a British miracle?'],
        ['Keynes', 'A miracle, Ronnie? Over three million people were out of work in 1982. Did you misplace them behind the growth chart?'],
      ],
      [
        ['Laffer', 'By 1989 private investment hit a postwar high as a share of GDP. Funny how firms buy machinery when they can keep the profits.'],
        ['Roosevelt', 'And household borrowing against property more than doubled relative to income. Your miracle came with monthly payments.'],
      ],
    ],
    context: 'Britain registered over three million unemployed in February 1982. Growth exceeded 5% in both 1987 and 1988. Between 1980 and 1989, secured household borrowing rose from 31.1% to 67.7% of household income. The teams are picking different years to make their cases.',
    sources: [
      ['UK Parliament, 1982 unemployment figures', 'https://api.parliament.uk/historic-hansard/written-answers/1982/mar/02/unemployment-statistics'],
      ['House of Lords Library, the UK economy in the 1980s', 'https://lordslibrary.parliament.uk/the-uk-economy-in-the-1980s/'],
    ],
  },
  {
    country: 'United States', flag: '🇺🇸', id: '840', center: [-98, 39], years: '1933–1943',
    topic: 'The New Deal',
    opening: 'How many people did your New Deal put to work, Franklin? Give me a number I can put on a napkin.',
    exchanges: [
      [
        ['Roosevelt', 'My WPA put 3.3 million people to work at its peak. They built bridges. What did your tax curve ever get across a river?'],
        ['Laffer', 'Lovely bridges, Franklin. Then came the 1937 slump. Did you keep the receipt for that recovery?'],
      ],
      [
        ['Keynes', 'Washington tightened the purse strings while the recovery was still wobbly. Who takes the crutches away halfway up the stairs?'],
        ['Reagan', 'And the Fed tightened up too, John. You can’t blame every tumble on the fellow holding the checkbook.'],
      ],
    ],
    context: 'The Works Progress Administration hired unemployed people for public projects. A second downturn began in 1937. Economists debate the relative roles of tighter fiscal policy, changes in bank reserves and monetary conditions.',
    sources: [
      ['FDR Library, jobs and relief', 'https://www.fdrlibrary.org/documents/356632/390882/teachable_greatdepression.pdf/f1abaaa3-4431-46f8-a081-9872bc2666f7#page=118'],
      ['Federal Reserve History, recession of 1937–38', 'https://www.federalreservehistory.org/essays/recession-of-1937-38'],
    ],
  },
  {
    country: 'Poland', flag: '🇵🇱', id: '616', center: [19, 52], years: '1989–1993',
    topic: 'Shock therapy',
    opening: 'All right, Arthur. Poland tore up the old rule book practically overnight. What did that buy the average Pole?',
    exchanges: [
      [
        ['Laffer', 'Free up prices, open up trade, let businesses breathe. Poland was growing again by 1992. First out of the slump!'],
        ['Roosevelt', 'And by the end of 1993, roughly one in six in the labor force was unemployed. Quite a victory parade. Who could afford the tram fare?'],
      ],
      [
        ['Reagan', 'Try buying a fridge when the shop is empty, Franklin. Who’ll stock the shelves if there’s no profit in it?'],
        ['Keynes', 'Now try selling that fridge to a man whose factory just closed. Output fell for two years before your recovery even started.'],
      ],
    ],
    context: 'Poland liberalized prices and trade during its transition away from central planning. GDP fell in 1990 and 1991, then grew in 1992. Registered unemployment was around 16% at the end of 1993. Many reforms and external shocks overlapped.',
    sources: [
      ['IMF, Poland’s transition', 'https://www.elibrary.imf.org/display/book/9781557754110/ch01.xml'],
      ['OECD, 1994 economic survey of Poland', 'https://www.oecd.org/content/dam/oecd/en/publications/reports/1994/01/oecd-economic-surveys-poland-1994_g1g17229/eco_surveys-pol-1994-en.pdf#page=10'],
      ['IMF, Polish employment statistics', 'https://www.imf.org/external/pubs/ft/scr/1998/cr9851.pdf#page=54'],
    ],
  },
  {
    country: 'France', flag: '🇫🇷', id: '250', center: [2, 46.5], years: '1981–1983',
    topic: 'Mitterrand’s U-turn',
    opening: 'Tell me, Professor, what happened when France tried to spend its way out of trouble all by itself?',
    exchanges: [
      [
        ['Keynes', 'Mitterrand raised benefits and the minimum wage. French demand picked up in 1982. Turns out people with money buy things!'],
        ['Reagan', 'Including imports, John. Lovely of Paris to send a stimulus package to the neighbors.'],
      ],
      [
        ['Roosevelt', 'Paris could have let the franc float and kept putting money in French pockets. Who says the neighbors get to set the budget?'],
        ['Laffer', 'The people holding francs, Franklin. By March 1983 Paris chose to tighten its belt. A short honeymoon with your spending plan.'],
      ],
    ],
    context: 'French stimulus boosted domestic demand while trading partners were restraining theirs. Pressure on the franc helped force a choice in 1983. France stayed in the European Monetary System and shifted toward restraint.',
    sources: [['IMF, France and the European Monetary System', 'https://www.elibrary.imf.org/display/book/9781475506969/ch14.xml']],
  },
  {
    country: 'United States', flag: '🇺🇸', id: '840', center: [-98, 39], years: '1981–1989',
    topic: 'Reaganomics',
    opening: 'You named an entire economic program after yourself, Ronnie. What was in it for the working man?',
    exchanges: [
      [
        ['Reagan', 'My 1981 tax cut took the top rate from 70% to 50%. Suddenly that next dollar was worth getting out of bed for.'],
        ['Roosevelt', 'Nearly 11% unemployment in late 1982, Ronnie. Plenty of Americans got out of bed. Where were they supposed to go?'],
      ],
      [
        ['Laffer', 'Look at my curve. Tax the next dollar too heavily and people stop earning it. Cut a high enough rate and revenue can rise.'],
        ['Keynes', 'Can rise, Arthur. Those cuts didn’t pay for themselves. Should I send the bill to the restaurant where you drew that curve?'],
      ],
    ],
    context: 'The 1981 law lowered marginal tax rates. The recession also coincided with tight monetary policy aimed at inflation. The subsequent recovery did not generate enough extra revenue to cover the tax cut’s estimated cost.',
    sources: [
      ['Brookings, the 1981 tax cuts', 'https://www.brookings.edu/articles/what-we-learned-from-reagans-tax-cuts/'],
      ['Federal Reserve History, recession of 1981–82', 'https://www.federalreservehistory.org/essays/recession-of-1981-82'],
    ],
  },
  {
    country: 'Germany', flag: '🇩🇪', id: '276', center: [10, 51], years: '2008–2009',
    topic: 'Short-time work',
    opening: 'When German factories ran short of orders, the state picked up part of the wage bill. What did it get for the money?',
    exchanges: [
      [
        ['Roosevelt', 'Germany helped cover lost wages when orders dried up. One estimate puts jobs saved at 235,000. You’re welcome, payroll department.'],
        ['Laffer', 'Did you ask which firms would have kept their staff anyway? I’d love a subsidy for wearing this tie.'],
      ],
      [
        ['Keynes', 'Fire a trained crew over a temporary slump and you’ll be teaching the lathe to operate itself when orders return.'],
        ['Reagan', 'And if the orders never return? You’ve paid a fine machinist to stay at a dying factory instead of moving to a busy one.'],
      ],
    ],
    context: 'Kurzarbeit compensated workers for part of their lost earnings when firms cut hours. The OECD cites an estimate of 235,000 jobs saved. The estimate depends on how employment would have changed without the scheme.',
    sources: [['OECD, the German labour market', 'https://www.oecd.org/content/dam/oecd/en/publications/reports/2012/09/the-german-labour-market_g17a21a4/5k92sn01tzzv-en.pdf#page=14']],
  },
  {
    country: 'Ireland', flag: '🇮🇪', id: '372', center: [-8, 53.4], years: '2015–2016',
    topic: 'The GDP surprise',
    opening: 'Let me guess, Arthur. You’ve found a country where the economy grew faster than anyone could spend the money.',
    exchanges: [
      [
        ['Laffer', 'Make a country attractive to multinationals and watch the numbers. Ireland’s July 2016 figures showed 26.3% growth in 2015!'],
        ['Keynes', 'Did the average Dubliner get a quarter more dinner, Arthur? Moving a patent is much easier than growing a potato.'],
      ],
      [
        ['Reagan', 'You’re comparing the family shopping basket with national output. Even I wouldn’t try to fit an aircraft lease in a grocery bag.'],
        ['Roosevelt', 'I’ll take the shopping basket, Ronnie. Personal spending rose 4.5% in that report. A good year, sure. A quarter richer? Hardly.'],
      ],
    ],
    context: 'In July 2016 Ireland reported 26.3% real GDP growth for 2015. Multinationals moving assets and activities across borders affected the figure. Household spending and GDP measure different things and their growth rates cannot simply be subtracted.',
    sources: [
      ['Central Statistics Office, 2015 annual results', 'https://www.cso.ie/en/releasesandpublications/er/nie/nationalincomeandexpenditureannualresults2015/'],
      ['OECD, why Irish GDP jumped', 'https://www.oecd.org/en/data/insights/data-explainers/2016/10/irish-gdp-up-by-26-per-cent-in-2015.html'],
    ],
  },
]
