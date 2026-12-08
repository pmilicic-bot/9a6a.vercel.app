import { config, fields, collection } from '@keystatic/core';

export default config({
  // Local files while developing, GitHub commits in production
  storage:
    process.env.NODE_ENV === 'development'
      ? { kind: 'local' }
      : {
          kind: 'github',
          repo: { owner: 'pmilicic-bot', name: '9a6a.vercel.app' },
        },
  ui: { brand: { name: '9A6A admin' } },
  collections: {
    articles: collection({
      label: 'Članci',
      slugField: 'title',
      path: 'content/articles/*',
      format: { data: 'json' },
      schema: {
        title: fields.slug({ name: { label: 'Naslov' } }),
        date: fields.text({ label: 'Datum (npr. 17. 01. 2018.)' }),
        category: fields.select({
          label: 'Kategorija',
          options: [
            { label: 'RADIO & CONTEST', value: 'RADIO & CONTEST' },
            { label: 'DX & CONTEST', value: 'DX & CONTEST' },
            { label: 'RADIO TEHNIKA', value: 'RADIO TEHNIKA' },
            { label: 'ZNANOST & TEHNOLOGIJA', value: 'ZNANOST & TEHNOLOGIJA' },
            { label: 'PUTOVANJA', value: 'PUTOVANJA' },
            { label: 'DX AKTIVNOST', value: 'DX AKTIVNOST' },
          ],
          defaultValue: 'PUTOVANJA',
        }),
        location: fields.text({ label: 'Lokacija' }),
        excerpt: fields.text({ label: 'Kratki opis', multiline: true }),
        body: fields.array(
          fields.text({ label: 'Odlomak', multiline: true }),
          {
            label: 'Tekst (odlomci)',
            itemLabel: (props) => props.value.slice(0, 60) || 'Odlomak',
          }
        ),
        source: fields.text({ label: 'Izvorni URL' }),
        sourceLabel: fields.text({ label: 'Naziv izvora' }),
        tag: fields.text({ label: 'Oznaka (npr. CN3A)' }),
        order: fields.integer({ label: 'Redoslijed pri istom datumu (manji broj = viši)' }),
        cover: fields.image({
          label: 'Naslovna fotografija',
          directory: 'public/images/articles',
          publicPath: '/images/articles/',
        }),
        images: fields.array(
          fields.object({
            file: fields.image({
              label: 'Slika',
              directory: 'public/images/articles',
              publicPath: '/images/articles/',
            }),
            alt: fields.text({ label: 'Opis slike' }),
          }),
          {
            label: 'Fotografije',
            itemLabel: (props) => props.fields.alt.value || 'Fotografija',
          }
        ),
      },
    }),
  },
});
