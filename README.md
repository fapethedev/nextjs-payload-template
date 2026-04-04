# Next.Js and Payload Starter Template

This is a project that the basis will serve as template for future project.
I set up Next.js with Payload CMS in an internationalized way front office url is prefixed by the local while calling Payload this
locale is used as Local param in api request URL. The PCM is also intl et localized indepently from the frontend.

This project used :

* Next.js 16.2.0
* Payload CMS 3.80.0
* Tailwind CSS v4
* Motion
* Shadcn/ui with jalco, soundcn, waves-cn and cardcn as additional registries
* Nodemailer 8
* Sentry 10
* NextInt 4
* React Email 5
* Simple Paralax Js 6
* React Scroll Paralax
* Serwist 9
* React 3Fiber 9

## AppFolder
*  app
*  backoffice
*  component
*  hooks
*  i18n
*  lib
*  message


## Internationalization
### With NextIntl

### With Payload

## Errors at statrup
### Warning

```bash
{
  err: Error: connect ECONNREFUSED 127.0.0.1:465
  at <unknown> (Error: connect ECONNREFUSED 127.0.0.1:465) {
  errno: -111,
  code: 'ESOCKET',
  syscall: 'connect',
  address: '127.0.0.1',
  port: 465,
  command: 'CONN'
  },
  msg: 'Error verifying Nodemailer transport.'
}
```

## Customization
### Theme selection

There is currently two group of component designed to manage the application theme using locale storage and cookie
The provider from [providers](src/backoffice/providers) folder and The [Theme-Provider](src/components/theme-provider.tsx) from Next-Theme.

You have to choose one, but you can combine them if you want.

### Fonts
This template is provided with Google font optimized for Next.js in [font.ts](src/app/(frontend)/%5Blocale%5D/font.ts).
There is three fonts, one for heading, one for body and the last one for action if button and link should use different font from heading.

To customize :

```typescript
  // font.ts
  const outfit = Outfit({
    // ...
    variable:"--font-sans",
    // ...
  });
```

```css
  /* global.css */
@theme inline {
  /* other config */
  --font-sans: var(--font-sans);
  /* other config */

}
```

```typescript jsx
// layout.tsx
// We apply font Outfit as font-sans in all element in html
<html

  className={cn("antialiased", "font-sans", outfit.variable)}
>
  {/*your code*/}
</html>

// or
// page.tsx

<div className="font-sans">
  The font will be just apply here
</div>
```

### Frontend That use PCMS Features

### Payload CMS component for frontend

All PCMS components are located in [src/components/payload](src/components/payload).
They are all on default component however adjustment will be made on them to match shadcn/ui components styles in terms of
margin, padding, rounding, spacing, display and more.

### Metadata Configuration

The [mergeOpenGraph](src/backoffice/utilities/mergeOpenGraph.ts) function is with the default PCMS metadata configuration
The [generateMeta](src/backoffice/utilities/generateMeta.ts) function is with the default PCMS metadata configuration

So don't forget to configure these two


### Tailwind Configuration

The setup is not fully as PCM and Next.js Frontoffice are not on the same configuration however frontend [global.css](src/app/(frontend)/%5Blocale%5D/globals.css)
config is used on payload [custom.scss](src/app/(payload)/custom.scss) for your own custom payload components
