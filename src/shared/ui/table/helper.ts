import { decode } from 'html-entities';

import * as cheerio from 'cheerio';
import type { TableProps } from '@shared/ui/table';

export function parseTableFromHtml(html: string): TableProps | null {

  const decodedHtml = decode(html);
  console.log(decodedHtml);

  const $ = cheerio.load(decodedHtml);

  const table = $('table').first();
  if (!table.length) return null;

  // ---- header ----
  const columns = table.find('thead th').map((_, th) => ({
    key: $(th).text().trim().toLowerCase(),
    title: $(th).text().trim(),
  })).get();

  // ---- body ----
  const data: TableProps['data'] = [];

  let currentService: any = null;

  table.find('tbody tr').each((_, tr) => {
    const tds = $(tr).find('td');

    // Если есть rowspan → новая услуга
    if (tds.length === 3) {
      const serviceTitle = $(tds[0]).text().trim();

      currentService = {
        id: serviceTitle.toLowerCase().replace(/\s+/g, '-'),
        title: serviceTitle,
        options: [],
      };

      data.push(currentService);

      currentService.options.push({
        id: crypto.randomUUID(),
        label: $(tds[1]).text().trim(),
        price: Number($(tds[2]).text().trim().replace(/\s/g, '')),
      });
    }
    // продолжение услуги
    else if (tds.length === 2 && currentService) {
      currentService.options.push({
        id: crypto.randomUUID(),
        label: $(tds[0]).text().trim(),
        price: Number($(tds[1]).text().trim()),
      });
    }
  });

  return {
    header: $('h2.dop-us').text().trim() || undefined,
    columns,
    data,
  };
}
