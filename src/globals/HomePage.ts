import type { GlobalConfig } from 'payload'

import { revalidateGlobal } from '../hooks/revalidate'

const pointsField = {
  name: 'points',
  type: 'array' as const,
  fields: [{ name: 'text', type: 'text' as const, required: true, localized: true }],
}

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Home Page',
  admin: { group: 'Pages' },
  access: { read: () => true },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Hero',
          fields: [
            {
              name: 'hero',
              type: 'group',
              fields: [
                { name: 'eyebrow', type: 'text', localized: true },
                { name: 'heading', type: 'text', localized: true, required: true },
                { name: 'subheading', type: 'textarea', localized: true },
                { name: 'image', type: 'upload', relationTo: 'media' },
              ],
            },
            {
              name: 'stats',
              type: 'array',
              maxRows: 4,
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'value', type: 'text', required: true },
                    { name: 'label', type: 'text', required: true, localized: true },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Featured products',
          fields: [
            {
              name: 'featuredProducts',
              label: 'Most requested products',
              type: 'relationship',
              relationTo: 'products',
              hasMany: true,
              maxRows: 4,
              admin: {
                description:
                  'Shown in the "Most requested" section, in this order (drag to reorder). Leave empty to show products ticked "Featured".',
              },
            },
          ],
        },
        {
          label: 'Who we serve',
          fields: [
            {
              name: 'segments',
              type: 'group',
              fields: [
                { name: 'heading', type: 'text', localized: true },
                { name: 'subheading', type: 'textarea', localized: true },
                {
                  name: 'enterprise',
                  type: 'group',
                  fields: [
                    { name: 'title', type: 'text', localized: true },
                    { name: 'text', type: 'textarea', localized: true },
                    pointsField,
                  ],
                },
                {
                  name: 'sme',
                  label: 'Small & medium businesses',
                  type: 'group',
                  fields: [
                    { name: 'title', type: 'text', localized: true },
                    { name: 'text', type: 'textarea', localized: true },
                    pointsField,
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Process & industries',
          fields: [
            {
              name: 'process',
              type: 'group',
              fields: [
                { name: 'heading', type: 'text', localized: true },
                {
                  name: 'steps',
                  type: 'array',
                  fields: [
                    { name: 'title', type: 'text', required: true, localized: true },
                    { name: 'text', type: 'textarea', localized: true },
                  ],
                },
              ],
            },
            {
              name: 'industries',
              type: 'group',
              fields: [
                { name: 'heading', type: 'text', localized: true },
                {
                  name: 'items',
                  type: 'array',
                  fields: [{ name: 'name', type: 'text', required: true, localized: true }],
                },
              ],
            },
          ],
        },
        {
          label: 'Call to action',
          fields: [
            {
              name: 'cta',
              type: 'group',
              fields: [
                { name: 'heading', type: 'text', localized: true },
                { name: 'text', type: 'textarea', localized: true },
              ],
            },
          ],
        },
      ],
    },
  ],
}
