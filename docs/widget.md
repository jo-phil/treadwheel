---
outline: [2, 3]
---

# Widget

Treadwheel provides a Web Component that adds an interactive widget to your
website, allowing visitors to unseal a given envelope.

## Importing the widget

To register the `<treadwheel-widget>` element, import the `treadwheel/widget`
module:

```javascript
import 'treadwheel/widget';
```

Alternatively, use a script tag to load it from a CDN:

```html-vue
<script type="module" src="https://cdn.jsdelivr.net/npm/treadwheel@{{ $version }}/dist/treadwheel-widget.min.js"></script>
```

## Using the widget

Add a `<treadwheel-widget>` element with an envelope to your HTML document:

```html
<treadwheel-widget
  envelope="tw__AgEAAAEAAAAdAAAAAAAD0JDP0xv5SdoC3-cuBvgm4Zlx1r49bjjXAtjhytleE44hxipVtUDI2BVzlwH8seTLoQZLgKULNWgP7guZsiDvB1Zufg6t9FN3-_xerZqmnaab4VS8pkA0okQC-3mVCsmSYE0TIIX7TsQo8DVRe7pTe30zTgi18FIvuBz1B7pHjcr8pSmvTbWTpG3cLL87Jw5Cwj0ujq56sApjjdGApztfYUzOqyhlsp3Lnme_-EdHiM_wPpSeFagi7XBVOxNFg5juyOBovj4O1p5Gme3QYap68ZcpsOT-QZOjwoOXh3fwmYOoSMUO5D_niqzmj5EEe9QK_grnsBFM-cWSmEAF8USJL7Q3AmYOk8Y5FUu-4Kh-snb2zuNxFYvNVqrWcJz60WKvZzDv3ATM6qMbJmLUugQQXeUnQEsHkjXNiUErR2EHk68Cf-fYSx4V-t9z3so"
></treadwheel-widget>
```

---

<treadwheel-widget envelope="tw__AgEAAAEAAAAdAAAAAAAD0JDP0xv5SdoC3-cuBvgm4Zlx1r49bjjXAtjhytleE44hxipVtUDI2BVzlwH8seTLoQZLgKULNWgP7guZsiDvB1Zufg6t9FN3-_xerZqmnaab4VS8pkA0okQC-3mVCsmSYE0TIIX7TsQo8DVRe7pTe30zTgi18FIvuBz1B7pHjcr8pSmvTbWTpG3cLL87Jw5Cwj0ujq56sApjjdGApztfYUzOqyhlsp3Lnme_-EdHiM_wPpSeFagi7XBVOxNFg5juyOBovj4O1p5Gme3QYap68ZcpsOT-QZOjwoOXh3fwmYOoSMUO5D_niqzmj5EEe9QK_grnsBFM-cWSmEAF8USJL7Q3AmYOk8Y5FUu-4Kh-snb2zuNxFYvNVqrWcJz60WKvZzDv3ATM6qMbJmLUugQQXeUnQEsHkjXNiUErR2EHk68Cf-fYSx4V-t9z3so">
</treadwheel-widget>

---

### Floating layout

To display the widget in a floating layout, include a button inside the element:

```html{2}
<treadwheel-widget envelope="tw__AgEAAAEAAAAdAAAAAAAD0JDP0xv5SdoC3-cuBvgm4Zlx1r49bjjXAtjhytleE44hxipVtUDI2BVzlwH8seTLoQZLgKULNWgP7guZsiDvB1Zufg6t9FN3-_xerZqmnaab4VS8pkA0okQC-3mVCsmSYE0TIIX7TsQo8DVRe7pTe30zTgi18FIvuBz1B7pHjcr8pSmvTbWTpG3cLL87Jw5Cwj0ujq56sApjjdGApztfYUzOqyhlsp3Lnme_-EdHiM_wPpSeFagi7XBVOxNFg5juyOBovj4O1p5Gme3QYap68ZcpsOT-QZOjwoOXh3fwmYOoSMUO5D_niqzmj5EEe9QK_grnsBFM-cWSmEAF8USJL7Q3AmYOk8Y5FUu-4Kh-snb2zuNxFYvNVqrWcJz60WKvZzDv3ATM6qMbJmLUugQQXeUnQEsHkjXNiUErR2EHk68Cf-fYSx4V-t9z3so">
  <button type="button">Click to reveal</button>
</treadwheel-widget>
```

---

<treadwheel-widget envelope="tw__AgEAAAEAAAAdAAAAAAAD0JDP0xv5SdoC3-cuBvgm4Zlx1r49bjjXAtjhytleE44hxipVtUDI2BVzlwH8seTLoQZLgKULNWgP7guZsiDvB1Zufg6t9FN3-_xerZqmnaab4VS8pkA0okQC-3mVCsmSYE0TIIX7TsQo8DVRe7pTe30zTgi18FIvuBz1B7pHjcr8pSmvTbWTpG3cLL87Jw5Cwj0ujq56sApjjdGApztfYUzOqyhlsp3Lnme_-EdHiM_wPpSeFagi7XBVOxNFg5juyOBovj4O1p5Gme3QYap68ZcpsOT-QZOjwoOXh3fwmYOoSMUO5D_niqzmj5EEe9QK_grnsBFM-cWSmEAF8USJL7Q3AmYOk8Y5FUu-4Kh-snb2zuNxFYvNVqrWcJz60WKvZzDv3ATM6qMbJmLUugQQXeUnQEsHkjXNiUErR2EHk68Cf-fYSx4V-t9z3so">
  <button type="button">Click to reveal</button>
</treadwheel-widget>

---

### HTML output

If the plaintext contains HTML, set `output="html"`:

```html{2}
<treadwheel-widget
  output="html"
  envelope="tw__AgEAAAEAAABGAAAAAAAD0JC6chw3tAdrhVmy5L28aC6rOXdYBir1dsMSC_d4f4rAd5VUc2WSyB2w0leMbGsWkJui71W1wTwLeMGgsI-y2MiGgQf2hP3nAbvpOV0mUkxggX7K2-sIn9w7hxKLF3qcnEbJnOPXgZLWaXsDSGQ8fkz2SvA2LUGgEUXtoDvjMw9SinKXD0gxvc5abmKeMvbajV2MAZTKTL3EvYnBzHS30DudKg5t8Pa_Jr5QdsYxPvaCPtoIyyGRAOsrwVm7IVlkE_lOn6pp5gjBivtU7kpKKlOfehPEgsP7C8Hop_pRNXGZrRmDTJMnKuwC6oWNBWQRLqMmtsIsvVVs8q1Tx4hJ6TpzAr1d7LFG-9pIRh3wROHtg1zO5E57v4WPFze2IHZBZiWmioMaDD1p1D_dzZQcGeIVU4tfXZt1NYAPnS3OdsRqizdC_HU2Hg4gyDQTuQj5kV1gK-CpvDC4_7CrYg7dH-czMIn3OSdwWPR18j3MB3EJk1hJfg"
></treadwheel-widget>
```

---

<treadwheel-widget output="html" envelope="tw__AgEAAAEAAABGAAAAAAAD0JC6chw3tAdrhVmy5L28aC6rOXdYBir1dsMSC_d4f4rAd5VUc2WSyB2w0leMbGsWkJui71W1wTwLeMGgsI-y2MiGgQf2hP3nAbvpOV0mUkxggX7K2-sIn9w7hxKLF3qcnEbJnOPXgZLWaXsDSGQ8fkz2SvA2LUGgEUXtoDvjMw9SinKXD0gxvc5abmKeMvbajV2MAZTKTL3EvYnBzHS30DudKg5t8Pa_Jr5QdsYxPvaCPtoIyyGRAOsrwVm7IVlkE_lOn6pp5gjBivtU7kpKKlOfehPEgsP7C8Hop_pRNXGZrRmDTJMnKuwC6oWNBWQRLqMmtsIsvVVs8q1Tx4hJ6TpzAr1d7LFG-9pIRh3wROHtg1zO5E57v4WPFze2IHZBZiWmioMaDD1p1D_dzZQcGeIVU4tfXZt1NYAPnS3OdsRqizdC_HU2Hg4gyDQTuQj5kV1gK-CpvDC4_7CrYg7dH-czMIn3OSdwWPR18j3MB3EJk1hJfg">
</treadwheel-widget>

---

::: danger
Do not use `output="html"` for envelopes from an unknown or untrusted source.
:::
