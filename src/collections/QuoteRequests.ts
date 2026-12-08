import type { CollectionConfig } from 'payload'

export const companySizeOptions = [
  { label: 'Individual / UMKM', value: 'micro' },
  { label: 'Small business (< 50 staff)', value: 'small' },
  { label: 'Medium business (50–250 staff)', value: 'medium' },
  { label: 'Enterprise (250+ staff)', value: 'enterprise' },
]

// Submitted from the website's contact form (via a server action, not the public API).
export const QuoteRequests: CollectionConfig = {
  slug: 'quote-requests',
  labels: { singular: 'Quote Request', plural: 'Quote Requests' },
  admin: {
    useAsTitle: 'name',
    group: 'Inbox',
    defaultColumns: ['name', 'company', 'product', 'status', 'createdAt'],
  },
  access: {
    create: ({ req }) => Boolean(req.user),
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  defaultSort: '-createdAt',
  fields: [
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Quotation sent', value: 'quoted' },
        { label: 'Won', value: 'won' },
        { label: 'Lost', value: 'lost' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'internalNotes',
      type: 'textarea',
      admin: { position: 'sidebar' },
    },
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'company', type: 'text' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'email', type: 'email', required: true },
        { name: 'phone', type: 'text' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'companySize', type: 'select', options: companySizeOptions },
        { name: 'product', type: 'text', admin: { description: 'Product of interest.' } },
      ],
    },
    { name: 'quantity', type: 'text' },
    { name: 'message', type: 'textarea' },
    { name: 'language', type: 'text', admin: { readOnly: true } },
  ],
}
