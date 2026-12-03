import tailwindcss from "@tailwindcss/vite";

const repositoryUrl =
  "https://github.com/yusufalitangoz/nuxt-4-shadcn-boilerplate";
const sourceUrl = `${repositoryUrl}/blob/main`;

export default defineNuxtConfig({
  css: ["~/assets/css/tailwind.css"],
  vite: { plugins: [tailwindcss()] },
  modules: [
    "@pinia/nuxt",
    "pinia-plugin-persistedstate/nuxt",
    "@nuxtjs/color-mode",
    "@vee-validate/nuxt",
    "vue-sonner/nuxt",
    "nuxt-vitalizer",
    "nuxt-security",
    "nuxt-ai-ready",
    "@nuxt/eslint",
    "@nuxtjs/i18n",
    "@vueuse/nuxt",
    "@nuxt/hints",
    "shadcn-nuxt",
    "@nuxt/image",
    "@nuxt/fonts",
    "@nuxtjs/seo",
    "@nuxt/icon",
    "@nuxt/a11y",
    "nuxt-svgo",
  ],
  compatibilityDate: "2026-12-03",
  fonts: {
    families: [
      {
        weights: [400, 500, 600],
        name: "Inter",
        global: true,
      },
    ],
  },
  nitro: {
    preset: "cloudflare-module",
    cloudflare: {
      wrangler: {
        name: "nuxt-4-shadcn-boilerplate",
        observability: {
          logs: {
            invocation_logs: true,
            enabled: true,
          },
          enabled: true,
        },
      },
      deployConfig: true,
      nodeCompat: true,
    },
  },
  aiReady: {
    llmsTxt: {
      sections: [
        {
          title: "Pages",
          description: "Application routes and pages",
          links: [
            {
              title: "Home",
              href: "/",
              description:
                "Main landing page with external links to Nuxt, Shadcn, and GitHub. Includes package.json display and example form.",
            },
            {
              title: "About",
              href: "/about",
              description: "About the Nuxt 4 and shadcn-vue boilerplate.",
            },
            {
              title: "Error Template",
              href: `${sourceUrl}/app/error.vue`,
              description:
                "Nuxt error template displaying the HTTP status code.",
            },
          ],
        },
        {
          title: "Layout Components",
          description: "Core layout components for page structure",
          links: [
            {
              title: "Header",
              href: `${sourceUrl}/app/components/layout/Header.vue`,
              description:
                "Fixed header with navigation menu, logo, color mode toggle, language switcher dropdown, and mobile responsive sheet menu.",
            },
            {
              title: "Footer",
              href: `${sourceUrl}/app/components/layout/Footer.vue`,
              description:
                "Footer with logo, social media links, navigation links, and copyright year.",
            },
            {
              title: "Logo",
              href: `${sourceUrl}/app/components/layout/Logo.vue`,
              description:
                "Logo rendered with NuxtImg and linked to the home page.",
            },
          ],
        },
        {
          title: "State Management",
          description: "Pinia stores for application state",
          links: [
            {
              title: "Link Groups Store",
              href: `${sourceUrl}/app/stores/link-groups.ts`,
              description:
                "Pinia store managing general navigation links and social media links.",
            },
          ],
        },
        {
          title: "Types",
          description: "TypeScript type definitions",
          links: [
            {
              title: "Link and LinkGroup",
              href: `${sourceUrl}/app/types/index.ts`,
              description:
                "Links define a name, destination, and optional icon. Link groups contain a group name and a list of links.",
            },
          ],
        },
        {
          title: "UI Components - Shadcn Vue",
          description:
            "Accessible UI components built on Reka UI primitives, styled with Tailwind CSS and using class-variance-authority for variants",
          links: [
            {
              title: "Shadcn Vue Components",
              href: `${repositoryUrl}/tree/main/app/components/ui`,
              description: "Collection of accessible UI components.",
            },
          ],
        },
        {
          title: "Utilities",
          description: "Helper functions and utilities",
          links: [
            {
              title: "cn() - Class Name Utility",
              href: `${sourceUrl}/app/utils/index.ts`,
              description:
                "Combines clsx and tailwind-merge for optimal className handling. Merges Tailwind classes intelligently.",
            },
          ],
        },
        {
          title: "Internationalization",
          description: "Multi-language support.",
          links: [
            {
              title: "Turkish (tr)",
              href: "/",
              description:
                "Default language. Translations for site name, descriptions, navigation, color modes, and error messages.",
            },
            {
              title: "English (en)",
              href: "/en",
              description:
                "English locale for site metadata, navigation, theme controls, and error messages.",
            },
          ],
        },
        {
          title: "Core Technologies",
          description: "Main framework and language",
          links: [
            {
              title: "Nuxt",
              href: "/",
              description:
                "Vue based full-stack framework with file-based routing, auto-imports, server-side rendering, and hybrid rendering modes.",
            },
            {
              title: "Vue",
              href: "/",
              description:
                "Progressive JavaScript framework with Composition API, reactive refs, computed properties, and template syntax.",
            },
            {
              title: "TypeScript",
              href: "/",
              description:
                "Typed superset of JavaScript with strict typeCheck enabled.",
            },
          ],
        },
        {
          title: "Styling & CSS",
          description: "Styling technologies",
          links: [
            {
              title: "Tailwind CSS 4",
              href: `${sourceUrl}/app/assets/css/tailwind.css`,
              description:
                "Tailwind CSS 4 runs through @tailwindcss/vite. Theme tokens use OKLCH colors, CSS variables, and @theme inline configuration.",
            },
            {
              title: "CSS Variables",
              href: "/",
              description:
                "Design tokens defined as CSS variables for background, foreground, card, primary, secondary, muted, destructive, border, input, ring, and chart colors.",
            },
            {
              title: "Dark Mode",
              href: "/",
              description:
                "Dark mode via .dark class on html element. Uses color mode for preference management (light/dark/system).",
            },
            {
              title: "Inter Font",
              href: "/",
              description: "Google Font loaded, applied globally to body.",
            },
          ],
        },
        {
          title: "State & Forms",
          description: "State management and form handling",
          links: [
            {
              title: "Pinia",
              href: "/",
              description:
                "Official Vue state management with setup stores syntax. Integrates with pinia-plugin-persistedstate for localStorage persistence.",
            },
            {
              title: "VeeValidate 5 beta and Zod 4",
              href: `${sourceUrl}/app/pages/index.vue`,
              description:
                "The example form passes a Zod 4 object schema directly to VeeValidate useForm and receives validated values in handleSubmit.",
            },
            {
              title: "VueUse",
              href: "/",
              description:
                "Vue composition utilities via @vueuse/nuxt for common Vue patterns.",
            },
          ],
        },
        {
          title: "UI & Icons",
          description: "UI components and icon libraries",
          links: [
            {
              title: "Shadcn Vue",
              href: "/",
              description:
                "Accessible component library built on Reka UI primitives. Configured with 'new-york' style and zinc base color.",
            },
            {
              title: "Reka UI",
              href: "/",
              description:
                "Headless UI primitives providing accessible components without styling.",
            },
            {
              title: "Lucide Icons",
              href: "/",
              description:
                "Icon library via @nuxt/icon in SVG mode. Includes lucide and simple-icons.",
            },
            {
              title: "Nuxt Image",
              href: "/",
              description:
                "Image optimization via @nuxt/image with NuxtImg component for automatic srcset and format conversion.",
            },
          ],
        },
        {
          title: "Developer Tools",
          description: "Development and build tools",
          links: [
            {
              title: "Nuxt DevTools",
              href: "https://nuxt.com/modules/devtools",
              description:
                "Nuxt DevTools 4 is enabled for debugging and inspection in development.",
            },
            {
              title: "Nuxt A11y",
              href: "https://nuxt.com/modules/a11y",
              description:
                "Automated accessibility scans during development, powered by axe-core.",
            },
            {
              title: "ESLint",
              href: "/",
              description:
                "Code linting. lint:fix script runs eslint --fix, prettier --write, and typecheck.",
            },
            {
              title: "Prettier",
              href: "/",
              description:
                "Code formatting with consistent style across the project.",
            },
            {
              title: "Nuxt SVGO",
              href: "/",
              description:
                "SVG optimization plugin for Nuxt to compress and optimize SVG files.",
            },
          ],
        },
        {
          title: "Performance & Security",
          description: "Optimization and security modules",
          links: [
            {
              title: "Nuxt Vitalizer",
              href: "/",
              description:
                "Performance optimization module for reducing bundle size.",
            },
            {
              title: "Nuxt Security",
              href: "/",
              description:
                "Nuxt Security applies security headers. Nuxt Robots manages crawler directives.",
            },
            {
              title: "Nuxt SEO",
              href: "/",
              description:
                "SEO toolkit with defineOgImage, useLocaleHead, and other SEO utilities.",
            },
            {
              title: "Nuxt Fonts",
              href: "/",
              description:
                "Font optimization with automatic font subsetting and display swap.",
            },
          ],
        },
        {
          title: "Deployment",
          description: "Deployment platforms and configuration",
          links: [
            {
              title: "Cloudflare Workers",
              href: `${sourceUrl}/nuxt.config.ts`,
              description:
                "The Nitro cloudflare-module preset generates the Wrangler deployment configuration from nuxt.config.ts.",
            },
            {
              title: "Package Manager",
              href: "/",
              description:
                "Bun as the primary package manager for faster installs and builds.",
            },
          ],
        },
        {
          title: "Project Scripts",
          description: "Available Bun scripts",
          links: [
            {
              title: "bun dev",
              href: "/",
              description: "Start development server with hot reload.",
            },
            {
              title: "bun build",
              href: "/",
              description: "Build for production.",
            },
            {
              title: "bun generate",
              href: "/",
              description: "Generate static site.",
            },
            {
              title: "bun preview",
              href: "/",
              description: "Preview production build locally.",
            },
            {
              title: "bun run lint",
              href: `${sourceUrl}/package.json`,
              description: "Check code with ESLint.",
            },
            {
              title: "bun run typecheck",
              href: `${sourceUrl}/package.json`,
              description: "Check Nuxt and TypeScript types.",
            },
            {
              title: "bun run lint:fix",
              href: `${sourceUrl}/package.json`,
              description:
                "Run ESLint with --fix, Prettier write, and typecheck.",
            },
            {
              title: "bun run postinstall",
              href: `${sourceUrl}/package.json`,
              description:
                "Run nuxt prepare to generate .nuxt directory and types.",
            },
          ],
        },
      ],
      notes: [
        "Contributing: This is an open source boilerplate project. Fork the repository, create a feature branch, commit changes, and open a Pull Request.",
        "License: MIT License - see LICENSE file for details.",
        `Repository ${repositoryUrl}`,
      ],
    },
    contentSignal: {
      aiInput: false,
      aiTrain: false,
      search: true,
    },
    runtimeSyncSecret: process.env.RUNTIME_SYNC_SECRET,
    runtimeSync: true,
    indexNow: true,
  },
  i18n: {
    baseUrl: process.env.BASE_URL,
    defaultLocale: "tr",
    locales: [
      {
        language: "tr-TR",
        name: "Türkçe",
        file: "tr.ts",
        code: "tr",
      },
      {
        language: "en-US",
        name: "English",
        file: "en.ts",
        code: "en",
      },
    ],
  },
  ogImage: {
    security: {
      secret: process.env.OG_IMAGE_SECRET,
      strict: true,
    },
  },
  robots: {
    blockNonSeoBots: true,
  },
  veeValidate: {
    componentNames: {
      Field: "VeeField",
    },
  },
  icon: {
    serverBundle: "local",
    mode: "svg",
    clientBundle: {
      scan: true,
    },
  },
  typescript: {
    typeCheck: true,
  },
  imports: {
    dirs: ["types"],
  },
  devtools: {
    enabled: true,
  },
  shadcn: {
    prefix: "",
  },
});
