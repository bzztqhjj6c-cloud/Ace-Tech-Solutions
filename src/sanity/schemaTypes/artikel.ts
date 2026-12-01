import { defineArrayMember, defineField, defineType } from "sanity";

export const DOELGROEPEN = [
  { title: "Zzp'ers", value: "zzp" },
  { title: "Opdrachtgevers", value: "opdrachtgever" },
  { title: "Iedereen", value: "iedereen" },
];

// Kennisartikel. Tekst met kopjes, opsommingen en links (Portable Text).
export const artikel = defineType({
  name: "artikel",
  title: "Kennisartikel",
  type: "document",
  fields: [
    defineField({
      name: "offline",
      title: "Offline zetten",
      description: "Zet aan en klik op Publish om dit artikel van de website te halen.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "titel",
      title: "Titel",
      type: "string",
      validation: (rule) => rule.required().max(110),
    }),
    defineField({
      name: "slug",
      title: "URL (slug)",
      type: "slug",
      options: { source: "titel", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "samenvatting",
      title: "Samenvatting",
      description:
        "Eén of twee zinnen. Staat in het overzicht, bovenaan het artikel en in Google (maximaal ongeveer 160 tekens).",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(200),
    }),
    defineField({
      name: "doelgroep",
      title: "Voor wie",
      type: "string",
      options: { list: DOELGROEPEN, layout: "radio" },
      initialValue: "iedereen",
    }),
    defineField({
      name: "gepubliceerdOp",
      title: "Gepubliceerd op",
      description: "Bepaalt de volgorde in het overzicht: het nieuwste artikel staat bovenaan.",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      options: { dateFormat: "D MMMM YYYY", timeFormat: "HH:mm" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "bijgewerktOp",
      title: "Bijgewerkt op (optioneel)",
      description: "Vul in als je het artikel later inhoudelijk aanpast.",
      type: "datetime",
      options: { dateFormat: "D MMMM YYYY", timeFormat: "HH:mm" },
    }),
    defineField({
      name: "tekst",
      title: "Tekst",
      description: "Gebruik 'Heading 2' voor tussenkopjes en de lijstknoppen voor opsommingen.",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Gewone tekst", value: "normal" },
            { title: "Tussenkop", value: "h2" },
            { title: "Kleine tussenkop", value: "h3" },
          ],
          lists: [
            { title: "Opsomming", value: "bullet" },
            { title: "Genummerd", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Vet", value: "strong" },
              { title: "Cursief", value: "em" },
            ],
            annotations: [
              defineArrayMember({
                name: "link",
                title: "Link",
                type: "object",
                fields: [
                  defineField({
                    name: "href",
                    title: "Adres",
                    description: "Bijvoorbeeld /opdrachten of https://www.kvk.nl",
                    type: "string",
                    validation: (rule) => rule.required(),
                  }),
                ],
              }),
            ],
          },
        }),
      ],
      validation: (rule) => rule.required(),
    }),
  ],
  orderings: [
    {
      title: "Nieuwste eerst",
      name: "gepubliceerdOpDesc",
      by: [{ field: "gepubliceerdOp", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "titel", doelgroep: "doelgroep", offline: "offline" },
    prepare({ title, doelgroep, offline }) {
      const groep = DOELGROEPEN.find((d) => d.value === doelgroep)?.title;
      return { title, subtitle: [offline === true ? "OFFLINE" : null, groep].filter(Boolean).join(" · ") };
    },
  },
});
