import type { CollectionConfig } from 'payload'

import { slugField } from '../fields/slug'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { productIconOptions } from '../lib/productIcons'

export const segmentOptions = [
  { label: 'Enterprise & large warehouses', value: 'enterprise' },
  { label: 'Small & medium businesses (UMKM)', value: 'sme' },
]

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'name',
    group: 'Catalog',
    defaultColumns: ['name', 'category', 'featured', '_status', 'updatedAt'],
    listSearchableFields: ['name', 'summary'],
  },
  access: {
    read: () => true,
  },
  versions: {
    drafts: true,
  },
  defaultSort: 'order',
  hooks: {
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
  fields: [
    { name: 'name', type: 'text', required: true, localized: true },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
    },
    {
      name: 'summary',
      type: 'textarea',
      localized: true,
      admin: { description: 'One or two sentences shown on product cards.' },
    },
    {
      name: 'images',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      admin: { description: 'The first image is used as the main photo.' },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Details',
          fields: [
            { name: 'description', type: 'richText', localized: true },
            {
              name: 'features',
              type: 'array',
              labels: { singular: 'Feature', plural: 'Features' },
              fields: [{ name: 'text', type: 'text', required: true, localized: true }],
            },
          ],
        },
        {
          label: 'Specifications',
          fields: [
            {
              name: 'specs',
              type: 'array',
              labels: { singular: 'Specification', plural: 'Specifications' },
              admin: {
                description: 'e.g. Material → Cold-rolled steel 1.2 mm; Load capacity → 500 kg/level',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', type: 'text', required: true, localized: true },
                    { name: 'value', type: 'text', required: true, localized: true },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    slugField('name'),
    {
      name: 'segments',
      type: 'select',
      hasMany: true,
      options: segmentOptions,
      defaultValue: ['enterprise', 'sme'],
      admin: { position: 'sidebar', description: 'Who is this product a good fit for?' },
    },
    {
      name: 'customizable',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar', description: 'Available in custom sizes / colours.' },
    },
    {
      name: 'minOrder',
      type: 'text',
      localized: true,
      admin: { position: 'sidebar', description: 'e.g. "1 unit" or "10 sets".' },
    },
    {
      name: 'icon',
      label: 'Illustration',
      type: 'select',
      options: [...productIconOptions],
      admin: {
        position: 'sidebar',
        description: "Line drawing shown until a photo is uploaded. Leave empty to use the category's drawing.",
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Show on the home page.' },
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar', description: 'Lower numbers appear first.' },
    },
  ],
}
