import type { GlobalConfig } from 'payload'

import { revalidateGlobal } from '../hooks/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  admin: { group: 'Settings' },
  access: { read: () => true },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Brand',
          fields: [
            { name: 'companyName', type: 'text', required: true, defaultValue: 'Company Name' },
            { name: 'tagline', type: 'text', localized: true },
            {
              type: 'row',
              fields: [
                {
                  name: 'logo',
                  type: 'upload',
                  relationTo: 'media',
                  admin: { description: 'Optional. Replaces the built-in brand logo.' },
                },
                {
                  name: 'logoOnDark',
                  label: 'Logo for dark backgrounds',
                  type: 'upload',
                  relationTo: 'media',
                  admin: { description: 'Optional. Used in the footer (e.g. a white version).' },
                },
              ],
            },
            {
              name: 'showCompanyName',
              type: 'checkbox',
              defaultValue: true,
              admin: { description: 'Show the company name as text next to the logo.' },
            },
            { name: 'footerText', type: 'textarea', localized: true },
          ],
        },
        {
          label: 'Contact',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'phone', type: 'text' },
                {
                  name: 'whatsapp',
                  type: 'text',
                  admin: { description: 'International format without +, e.g. 6281234567890' },
                },
              ],
            },
            { name: 'email', type: 'email' },
            { name: 'address', type: 'textarea', localized: true },
            { name: 'openingHours', type: 'text', localized: true },
            {
              name: 'mapEmbedUrl',
              type: 'text',
              admin: {
                description:
                  'Google Maps → Share → Embed a map → copy only the URL inside src="…".',
              },
            },
          ],
        },
        {
          label: 'Social',
          fields: [
            { name: 'instagram', type: 'text' },
            { name: 'linkedin', type: 'text' },
            { name: 'facebook', type: 'text' },
            { name: 'youtube', type: 'text' },
            { name: 'tiktok', type: 'text' },
          ],
        },
        {
          label: 'SEO',
          fields: [
            {
              name: 'metaDescription',
              type: 'textarea',
              localized: true,
              admin: { description: 'Default description shown in Google results.' },
            },
            { name: 'ogImage', type: 'upload', relationTo: 'media' },
          ],
        },
      ],
    },
  ],
}
