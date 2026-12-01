import baseNews from './newsData.json';
import { ixcAiAutomationNews } from './content/ixcAiAutomationNews';
import { ixcAugust2026News } from './content/ixcAugust2026News';
import { ixcJuly2026News } from './content/ixcJuly2026News';
import { ixcJune2026News } from './content/ixcJune2026News';
import { ixcNovember2026News } from './content/ixcNovember2026News';
import { ixcOctober2026News } from './content/ixcOctober2026News';
import { ixcRecordingNews } from './content/ixcRecordingNews';
import { ixcSeptember2026News } from './content/ixcSeptember2026News';
import { ixcWebV7News } from './content/ixcWebV7News';

export type NewsItem = (typeof baseNews)[number];

const newsData: NewsItem[] = [
  ixcNovember2026News as NewsItem,
  ixcOctober2026News as NewsItem,
  ixcSeptember2026News as NewsItem,
  ixcAugust2026News as NewsItem,
  ixcRecordingNews as NewsItem,
  ixcJuly2026News as NewsItem,
  ixcJune2026News as NewsItem,
  ixcAiAutomationNews as NewsItem,
  ixcWebV7News as NewsItem,
  ...(baseNews as NewsItem[]),
];

export default newsData;
