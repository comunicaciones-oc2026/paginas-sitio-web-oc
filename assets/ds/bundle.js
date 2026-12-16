/* @ds-bundle: {"format":4,"namespace":"ObservatorioDelCNcerDesignSystem_6e7a7b","components":[{"name":"Icon","sourcePath":"components/Icon/Icon.jsx"},{"name":"AudienceCard","sourcePath":"components/content/AudienceCard.jsx"},{"name":"BlogPostCard","sourcePath":"components/content/BlogPostCard.jsx"},{"name":"NavIcon","sourcePath":"components/content/NavIcon.jsx"},{"name":"StatItem","sourcePath":"components/content/StatItem.jsx"},{"name":"TopicCard","sourcePath":"components/content/TopicCard.jsx"},{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Button","sourcePath":"components/forms/Button.jsx"},{"name":"IconButton","sourcePath":"components/forms/IconButton.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"}],"sourceHashes":{"components/Icon/Icon.jsx":"69479a1bc472","components/content/AudienceCard.jsx":"22b9fd34e05e","components/content/BlogPostCard.jsx":"b46bf0b2b89a","components/content/NavIcon.jsx":"b667b72cd101","components/content/StatItem.jsx":"10fb5994042a","components/content/TopicCard.jsx":"01ee7a3486b7","components/core/Avatar.jsx":"b98e34d64eca","components/core/Badge.jsx":"1ab5bbcf404e","components/core/Card.jsx":"2acb5c2a6746","components/core/Eyebrow.jsx":"92bc97aa8201","components/forms/Button.jsx":"c1d663a41acf","components/forms/IconButton.jsx":"972cebbd2461","components/forms/Input.jsx":"07bf402c7f3d","ui_kits/website/Article.jsx":"90acd56f37d1","ui_kits/website/BlogIndex.jsx":"6dc5ab417a5d","ui_kits/website/Footer.jsx":"a70e74d585d9","ui_kits/website/Header.jsx":"754809cfad76","ui_kits/website/MamaHome.jsx":"2a6d7cb8dd75","ui_kits/website/doc-page.js":"371bab66f42d"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.ObservatorioDelCNcerDesignSystem_6e7a7b = window.ObservatorioDelCNcerDesignSystem_6e7a7b || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/Icon/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Icon — envoltorio delgado sobre el set de íconos Lucide (el mismo que usan
 * los sitios de ODC, referenciado como `i-lucide-*`). Se renderiza como un
 * span con CSS mask para heredar el `color` circundante vía currentColor.
 * Obtiene los SVG desde el CDN de Iconify.
 */
function Icon({
  name,
  size = 24,
  color,
  strokeWidth,
  style = {},
  className = '',
  ...rest
}) {
  const url = `https://api.iconify.design/lucide/${name}.svg`;
  return /*#__PURE__*/React.createElement("span", _extends({
    role: "img",
    "aria-hidden": "true",
    className: className,
    style: {
      display: 'inline-block',
      width: size,
      height: size,
      flexShrink: 0,
      backgroundColor: color || 'currentColor',
      WebkitMaskImage: `url(${url})`,
      maskImage: `url(${url})`,
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
      WebkitMaskPosition: 'center',
      maskPosition: 'center',
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/Icon/Icon.jsx", error: String((e && e.message) || e) }); }

// components/content/NavIcon.jsx
try { (() => {
/**
 * NavIcon — un ícono de acento sobre una etiqueta navy pequeña, usado en la
 * grilla de accesos rápidos "En esta página". Todo el bloque es un enlace
 * que se desvanece al hover.
 */
function NavIcon({
  icon,
  label,
  href = '#',
  style = {}
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 16,
      textAlign: 'center',
      textDecoration: 'none',
      opacity: h ? 0.8 : 1,
      transition: 'opacity var(--dur-base) var(--ease-standard)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent-strong)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 48
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-sm)',
      fontWeight: 500,
      color: 'var(--navy-500)'
    }
  }, label));
}
Object.assign(__ds_scope, { NavIcon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/NavIcon.jsx", error: String((e && e.message) || e) }); }

// components/content/StatItem.jsx
try { (() => {
/**
 * StatItem — bloque de cifra centrado usado en el panel "Datos y realidad en
 * Chile". Un ícono ilustrado rosado suave (o imagen) sobre una cifra grande
 * en navy y una etiqueta en tinta muted.
 */
function StatItem({
  image,
  icon,
  value,
  label,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, image ? /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: "",
    style: {
      width: 80,
      height: 80,
      objectFit: 'contain'
    }
  }) : icon ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 80,
      height: 80,
      borderRadius: 'var(--radius-full)',
      background: 'var(--accent-tint)',
      color: 'var(--accent-strong)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }) : null, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '20px 0 0',
      fontSize: 'var(--text-3xl)',
      fontWeight: 800,
      color: 'var(--navy-500)'
    }
  }, value), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '12px 0 0',
      maxWidth: 200,
      fontSize: 'var(--text-sm)',
      color: 'var(--ink-body)',
      lineHeight: 'var(--leading-relaxed)'
    }
  }, label));
}
Object.assign(__ds_scope, { StatItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/StatItem.jsx", error: String((e && e.message) || e) }); }

// components/core/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Avatar — imagen redonda o fallback. Se usa para autores de posts. Cae a un
 * círculo relleno de acento con un ícono o iniciales cuando no hay src.
 */
function Avatar({
  src,
  alt = '',
  name,
  icon,
  size = 40,
  style = {},
  ...rest
}) {
  const initials = name ? name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase() : null;
  const common = {
    width: size,
    height: size,
    borderRadius: 'var(--radius-full)',
    flexShrink: 0,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    ...style
  };
  if (src) {
    return /*#__PURE__*/React.createElement("img", _extends({
      src: src,
      alt: alt,
      style: {
        ...common,
        objectFit: 'cover'
      }
    }, rest));
  }
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      ...common,
      background: 'var(--accent)',
      color: 'var(--accent-contrast)',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: size * 0.4
    }
  }, rest), icon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: size * 0.5
  }) : initials);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — píldora de categoría / estado. `subtle` (con tinte de acento) es el
 * default de la casa usado en los posts del blog; también hay `solid` y
 * `outline`. Con tinte de acento.
 */
function Badge({
  children,
  variant = 'subtle',
  tone = 'accent',
  size = 'md',
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      fs: 11,
      pad: '2px 8px'
    },
    md: {
      fs: 12,
      pad: '4px 10px'
    },
    lg: {
      fs: 13,
      pad: '5px 12px'
    }
  };
  const s = sizes[size] || sizes.md;
  const tones = {
    accent: {
      soft: 'var(--accent-soft)',
      softText: 'var(--accent-strong)',
      solid: 'var(--accent)',
      solidText: 'var(--accent-contrast)',
      line: 'var(--accent-muted)'
    },
    navy: {
      soft: 'var(--navy-50)',
      softText: 'var(--navy-500)',
      solid: 'var(--navy-500)',
      solidText: '#fff',
      line: 'var(--navy-200)'
    },
    neutral: {
      soft: '#f1f1f3',
      softText: 'var(--ink-body)',
      solid: 'var(--ink-body)',
      solidText: '#fff',
      line: 'var(--border-default)'
    }
  };
  const t = tones[tone] || tones.accent;
  const variants = {
    subtle: {
      background: t.soft,
      color: t.softText,
      border: '1px solid transparent'
    },
    solid: {
      background: t.solid,
      color: t.solidText,
      border: '1px solid transparent'
    },
    outline: {
      background: 'transparent',
      color: t.softText,
      border: `1px solid ${t.line}`
    }
  };
  const v = variants[variant] || variants.subtle;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      fontFamily: 'var(--font-sans)',
      fontSize: s.fs,
      fontWeight: 700,
      lineHeight: 1.4,
      padding: s.pad,
      borderRadius: 'var(--radius-full)',
      ...v,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/content/BlogPostCard.jsx
try { (() => {
/**
 * BlogPostCard — la tarjeta de artículo del índice del blog. Variante naked:
 * imagen con radio de 24px, meta de badge + fecha, título, descripción, fila
 * de autor. `horizontal` ubica la imagen junto al texto (usada para el
 * primer post destacado).
 */
function BlogPostCard({
  image,
  badge,
  date,
  title,
  description,
  author,
  authorAvatar,
  href = '#',
  horizontal = false,
  style = {}
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: horizontal ? 'grid' : 'flex',
      gridTemplateColumns: horizontal ? '1.1fr 1fr' : undefined,
      flexDirection: 'column',
      gap: horizontal ? 32 : 0,
      alignItems: horizontal ? 'center' : 'stretch',
      fontFamily: 'var(--font-sans)',
      textDecoration: 'none',
      ...style
    }
  }, image && /*#__PURE__*/React.createElement("div", {
    style: {
      overflow: 'hidden',
      borderRadius: 'var(--radius-card)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: "",
    style: {
      width: '100%',
      height: horizontal ? 300 : 210,
      objectFit: 'cover',
      transform: h ? 'scale(1.03)' : 'scale(1)',
      transition: 'transform var(--dur-slow) var(--ease-standard)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: image && !horizontal ? 18 : 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 12
    }
  }, badge && /*#__PURE__*/React.createElement(__ds_scope.Badge, null, badge), date && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ink-faint)'
    }
  }, "\xB7"), /*#__PURE__*/React.createElement("time", {
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--ink-faint)'
    }
  }, date))), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: horizontal ? 'var(--text-2xl)' : 'var(--text-xl)',
      fontWeight: 800,
      color: 'var(--navy-500)',
      transition: 'color var(--dur-base)',
      ...(h ? {
        color: 'var(--accent-strong)'
      } : {})
    }
  }, title), description && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '10px 0 0',
      fontSize: 'var(--text-sm)',
      color: 'var(--ink-body)',
      lineHeight: 'var(--leading-relaxed)',
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    }
  }, description), author && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
    src: authorAvatar,
    name: author,
    size: 26
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-sm)',
      fontWeight: 600,
      color: 'var(--navy-500)'
    }
  }, author))));
}
Object.assign(__ds_scope, { BlogPostCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/BlogPostCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — la superficie de ODC: blanca, radio de 24px, sombra suave y baja.
 * Elevación opcional al hover. Usa `padding` para el espacio interno; en 0
 * cuando la tarjeta contiene una banda de imagen full-bleed.
 */
function Card({
  children,
  padding = 28,
  hover = false,
  onClick,
  style = {},
  ...rest
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-card)',
      boxShadow: h && hover ? 'var(--shadow-hover)' : 'var(--shadow-card)',
      padding,
      overflow: 'hidden',
      transition: 'box-shadow var(--dur-slow) var(--ease-standard), transform var(--dur-slow) var(--ease-standard)',
      transform: h && hover ? 'translateY(-3px)' : 'none',
      cursor: onClick ? 'pointer' : 'default',
      ...style
    },
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false)
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Eyebrow — el pequeño antetítulo de acento en mayúsculas sobre los títulos
 * (ej. "HUB DE CÁNCER DE MAMA"). Color accent-strong, tracking amplio.
 */
function Eyebrow({
  children,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("p", _extends({
    style: {
      margin: 0,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-sm)',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-eyebrow)',
      color: 'var(--accent-strong)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/forms/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — la acción de ODC. Forma de píldora por defecto. Primary es un
 * botón navy relleno (usado en todos los CTA principales de la marca);
 * `accent` es la variante durazno/rosado rellena; `soft` es el secundario
 * apagado; además de ghost y link.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  leadingIcon,
  trailingIcon,
  block = false,
  disabled = false,
  href,
  onClick,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      fontSize: 13,
      padding: '7px 14px',
      gap: 6,
      icon: 15
    },
    md: {
      fontSize: 14,
      padding: '10px 18px',
      gap: 8,
      icon: 17
    },
    lg: {
      fontSize: 15,
      padding: '13px 24px',
      gap: 9,
      icon: 19
    }
  };
  const s = sizes[size] || sizes.md;
  const variants = {
    primary: {
      background: 'var(--cta-bg)',
      color: 'var(--cta-fg)',
      border: '1px solid transparent'
    },
    accent: {
      background: 'var(--accent)',
      color: 'var(--accent-contrast)',
      border: '1px solid transparent'
    },
    soft: {
      background: 'var(--accent-muted)',
      color: 'var(--accent-contrast)',
      border: '1px solid transparent'
    },
    outline: {
      background: 'transparent',
      color: 'var(--navy-500)',
      border: '1px solid var(--navy-200)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--navy-500)',
      border: '1px solid transparent'
    },
    link: {
      background: 'transparent',
      color: 'var(--accent-strong)',
      border: '1px solid transparent'
    }
  };
  const v = variants[variant] || variants.primary;
  const isLink = variant === 'link';
  const base = {
    display: block ? 'flex' : 'inline-flex',
    width: block ? '100%' : undefined,
    alignItems: 'center',
    justifyContent: 'center',
    gap: s.gap,
    fontFamily: 'var(--font-sans)',
    fontWeight: 700,
    fontSize: s.fontSize,
    lineHeight: 1.2,
    padding: isLink ? 0 : s.padding,
    borderRadius: isLink ? 0 : 'var(--radius-full)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    transition: 'background var(--dur-base) var(--ease-standard), opacity var(--dur-base) var(--ease-standard), transform var(--dur-fast) var(--ease-standard)',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    ...v,
    ...style
  };
  const hoverBg = {
    primary: 'var(--cta-bg-hover)',
    accent: 'var(--accent-strong)',
    soft: 'var(--accent)',
    outline: 'var(--navy-50)',
    ghost: 'var(--navy-50)',
    link: 'transparent'
  }[variant];
  const onEnter = e => {
    if (!disabled) {
      if (!isLink) e.currentTarget.style.background = hoverBg;else e.currentTarget.style.opacity = '0.7';
    }
  };
  const onLeave = e => {
    if (!disabled) {
      e.currentTarget.style.background = v.background;
      e.currentTarget.style.opacity = '1';
    }
  };
  const onDown = e => {
    if (!disabled && !isLink) e.currentTarget.style.transform = 'scale(0.97)';
  };
  const onUp = e => {
    if (!disabled) e.currentTarget.style.transform = 'scale(1)';
  };
  const content = /*#__PURE__*/React.createElement(React.Fragment, null, leadingIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: leadingIcon,
    size: s.icon
  }), children, trailingIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: trailingIcon,
    size: s.icon
  }));
  const Tag = href ? 'a' : 'button';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    onClick: onClick,
    disabled: href ? undefined : disabled,
    style: base,
    onMouseEnter: onEnter,
    onMouseLeave: onLeave,
    onMouseDown: onDown,
    onMouseUp: onUp
  }, rest), content);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Button.jsx", error: String((e && e.message) || e) }); }

// components/content/AudienceCard.jsx
try { (() => {
/**
 * AudienceCard — tarjeta horizontal con un avatar de acento + copy a la
 * izquierda y una banda de foto alta a la derecha. De la sección
 * "Información para ti".
 */
function AudienceCard({
  icon,
  image,
  title,
  description,
  cta = 'Ver contenidos',
  href = '#',
  flip = false,
  style = {}
}) {
  return /*#__PURE__*/React.createElement(__ds_scope.Card, {
    padding: 0,
    hover: true,
    style: {
      display: 'flex',
      height: '100%',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      padding: 28
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 56,
      height: 56,
      borderRadius: 'var(--radius-full)',
      background: 'var(--accent)',
      color: 'var(--accent-contrast)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 28
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: '24px 0 0',
      fontSize: 'var(--text-xl)',
      fontWeight: 700,
      color: 'var(--navy-500)'
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '12px 0 0',
      fontSize: 'var(--text-sm)',
      color: 'var(--ink-body)',
      lineHeight: 'var(--leading-relaxed)'
    }
  }, description), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      paddingTop: 24
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "link",
    trailingIcon: "arrow-right",
    href: href
  }, cta))), image && /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: "",
    style: {
      width: 140,
      flexShrink: 0,
      alignSelf: 'stretch',
      objectFit: 'cover',
      transform: flip ? 'scaleX(-1)' : 'none'
    }
  }));
}
Object.assign(__ds_scope, { AudienceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/AudienceCard.jsx", error: String((e && e.message) || e) }); }

// components/content/TopicCard.jsx
try { (() => {
/**
 * TopicCard — tarjeta de contenido vertical: banda de foto full-bleed,
 * título, descripción, enlace de acento "Ver más". Tal como en la grilla
 * "Temas clave".
 */
function TopicCard({
  image,
  title,
  description,
  cta = 'Ver más',
  href = '#',
  style = {}
}) {
  return /*#__PURE__*/React.createElement(__ds_scope.Card, {
    padding: 0,
    hover: true,
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      ...style
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: "",
    style: {
      height: 208,
      width: '100%',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      padding: 24
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 'var(--text-xl)',
      fontWeight: 700,
      color: 'var(--navy-500)',
      margin: 0
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '8px 0 0',
      fontSize: 'var(--text-sm)',
      color: 'var(--ink-body)',
      lineHeight: 'var(--leading-relaxed)'
    }
  }, description), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      paddingTop: 16
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "link",
    trailingIcon: "arrow-right",
    href: href
  }, cta))));
}
Object.assign(__ds_scope, { TopicCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/TopicCard.jsx", error: String((e && e.message) || e) }); }

// components/forms/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * IconButton — un control cuadrado/redondo de solo ícono (toggle de tema,
 * cerrar, enlaces sociales del footer). Ghost por defecto, igual al ghost
 * neutral de Nuxt UI.
 */
function IconButton({
  icon,
  variant = 'ghost',
  size = 'md',
  round = false,
  disabled = false,
  ariaLabel,
  onClick,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: 32,
    md: 40,
    lg: 48
  };
  const iconSizes = {
    sm: 17,
    md: 20,
    lg: 22
  };
  const dim = sizes[size] || sizes.md;
  const variants = {
    ghost: {
      background: 'transparent',
      color: 'var(--navy-500)'
    },
    soft: {
      background: 'var(--navy-50)',
      color: 'var(--navy-500)'
    },
    solid: {
      background: 'var(--cta-bg)',
      color: '#fff'
    },
    accent: {
      background: 'var(--accent)',
      color: 'var(--accent-contrast)'
    }
  };
  const v = variants[variant] || variants.ghost;
  const hoverBg = {
    ghost: 'var(--navy-50)',
    soft: 'var(--navy-100)',
    solid: 'var(--cta-bg-hover)',
    accent: 'var(--accent-strong)'
  }[variant];
  return /*#__PURE__*/React.createElement("button", _extends({
    "aria-label": ariaLabel,
    onClick: onClick,
    disabled: disabled,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: dim,
      height: dim,
      borderRadius: round ? 'var(--radius-full)' : 'var(--radius-md)',
      border: 'none',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      transition: 'background var(--dur-base) var(--ease-standard)',
      ...v,
      ...style
    },
    onMouseEnter: e => {
      if (!disabled) e.currentTarget.style.background = hoverBg;
    },
    onMouseLeave: e => {
      if (!disabled) e.currentTarget.style.background = v.background;
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: iconSizes[size] || 20
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — campo de texto que iguala el input neutral de Nuxt UI: borde
 * sutil, radio de 12px, anillo de foco en el acento. Ícono inicial/final y
 * label opcionales.
 */
function Input({
  label,
  placeholder,
  type = 'text',
  value,
  defaultValue,
  onChange,
  leadingIcon,
  trailingIcon,
  size = 'md',
  disabled = false,
  id,
  style = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const sizes = {
    sm: {
      h: 36,
      fs: 13,
      pad: 12
    },
    md: {
      h: 42,
      fs: 14,
      pad: 14
    },
    lg: {
      h: 48,
      fs: 15,
      pad: 16
    }
  };
  const s = sizes[size] || sizes.md;
  const iconSize = size === 'lg' ? 19 : 17;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: id,
    style: {
      display: 'block',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--navy-500)',
      marginBottom: 6
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      height: s.h,
      padding: `0 ${s.pad}px`,
      background: disabled ? 'var(--navy-50)' : '#fff',
      border: `1px solid ${focus ? 'var(--accent-strong)' : 'var(--border-default)'}`,
      boxShadow: focus ? '0 0 0 3px color-mix(in srgb, var(--accent-strong) 22%, transparent)' : 'none',
      borderRadius: 'var(--radius-md)',
      transition: 'border-color var(--dur-base), box-shadow var(--dur-base)',
      opacity: disabled ? 0.6 : 1
    }
  }, leadingIcon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ink-faint)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: leadingIcon,
    size: iconSize
  })), /*#__PURE__*/React.createElement("input", _extends({
    id: id,
    type: type,
    placeholder: placeholder,
    value: value,
    defaultValue: defaultValue,
    onChange: onChange,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      minWidth: 0,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      fontFamily: 'inherit',
      fontSize: s.fs,
      color: 'var(--navy-700)'
    }
  }, rest)), trailingIcon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ink-faint)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: trailingIcon,
    size: iconSize
  }))));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Article.jsx
try { (() => {
const DSA = window.ObservatorioDelCNcerDesignSystem_6e7a7b;
function Article({
  onNav
}) {
  const {
    Badge,
    Avatar,
    Button,
    Icon,
    BlogPostCard
  } = DSA;
  const IMGA = "../../assets/images/";
  const related = (window.POSTS || []).slice(1, 4);
  return /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 720,
      margin: '0 auto',
      padding: '0 24px 40px'
    }
  }, /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '20px 0',
      fontSize: 14,
      color: 'var(--ink-faint)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav('blog');
    },
    style: {
      color: 'var(--ink-body)'
    }
  }, "Blog"), /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-right",
    size: 14
  }), /*#__PURE__*/React.createElement("span", null, "Prevenci\xF3n")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(Badge, null, "Prevenci\xF3n"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ink-faint)'
    }
  }, "\xB7"), /*#__PURE__*/React.createElement("time", {
    style: {
      fontSize: 14,
      color: 'var(--ink-faint)'
    }
  }, "1 jun 2026")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 40,
      fontWeight: 800,
      lineHeight: 1.12,
      color: 'var(--navy-500)',
      margin: 0
    }
  }, "La prevenci\xF3n como primera l\xEDnea de defensa contra el c\xE1ncer"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '20px 0 0',
      fontSize: 19,
      lineHeight: 1.6,
      color: 'var(--ink-body)'
    }
  }, "Conocer los factores de riesgo y adoptar h\xE1bitos saludables marca una diferencia concreta. Te explicamos qu\xE9 dice la evidencia y c\xF3mo puedes actuar desde hoy."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    src: "https://i.pravatar.cc/128?u=odc-team",
    size: 36
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--navy-500)'
    }
  }, "Equipo Observatorio del C\xE1ncer")), /*#__PURE__*/React.createElement("img", {
    src: IMGA + 'ilustracion-autoexamen-mama.png',
    alt: "",
    style: {
      width: '100%',
      height: 380,
      objectFit: 'cover',
      borderRadius: 'var(--radius-card)',
      margin: '32px 0'
    }
  }), /*#__PURE__*/React.createElement("article", {
    style: {
      fontSize: 17,
      lineHeight: 1.75,
      color: 'var(--ink-body)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 26,
      fontWeight: 800,
      color: 'var(--navy-500)',
      margin: '8px 0 16px'
    }
  }, "El c\xE1ncer no es solo mala suerte"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 20px'
    }
  }, "Durante a\xF1os predomin\xF3 la idea de que el c\xE1ncer era, en gran medida, una cuesti\xF3n de azar. La evidencia acumulada en las \xFAltimas d\xE9cadas contradice esa visi\xF3n: estudios de la IARC sugieren que entre el 30 y el 50\xA0% de los casos son potencialmente prevenibles mediante cambios en el estilo de vida y la detecci\xF3n temprana."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 24px'
    }
  }, "Esto no significa culpar a quienes enferman \u2014 el c\xE1ncer es una enfermedad compleja, multifactorial. Significa que hay espacio real para actuar, tanto a nivel individual como colectivo."), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 26,
      fontWeight: 800,
      color: 'var(--navy-500)',
      margin: '8px 0 16px'
    }
  }, "Los factores de riesgo modificables"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 16px'
    }
  }, "La investigaci\xF3n identifica un conjunto de factores sobre los que s\xED podemos incidir:"), /*#__PURE__*/React.createElement("ul", {
    style: {
      margin: '0 0 24px',
      paddingLeft: 22,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--navy-500)'
    }
  }, "Tabaco."), " El factor modificable m\xE1s importante a nivel global, asociado a al menos 15 tipos de c\xE1ncer."), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--navy-500)'
    }
  }, "Alcohol."), " Incluso en cantidades moderadas eleva el riesgo de varios c\xE1nceres."), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--navy-500)'
    }
  }, "Peso y actividad f\xEDsica."), " Al menos 150 minutos semanales de intensidad moderada."), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--navy-500)'
    }
  }, "Exposici\xF3n solar."), " Protecci\xF3n diaria frente a la radiaci\xF3n ultravioleta.")), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: '32px 0',
      padding: '4px 0 4px 24px',
      borderLeft: '4px solid var(--accent)',
      fontSize: 22,
      fontWeight: 700,
      lineHeight: 1.4,
      color: 'var(--navy-500)'
    }
  }, "Un futuro con menos c\xE1ncer y m\xE1s esperanza se construye con informaci\xF3n, pol\xEDtica p\xFAblica y participaci\xF3n de toda la comunidad."), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 26,
      fontWeight: 800,
      color: 'var(--navy-500)',
      margin: '8px 0 16px'
    }
  }, "La detecci\xF3n temprana cambia el pron\xF3stico"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 24px'
    }
  }, "Prevenir no es solo evitar que el c\xE1ncer aparezca \u2014 tambi\xE9n es detectarlo cuando a\xFAn es tratable. En Chile, el sistema de salud ofrece tamizaje para c\xE1ncer cervicouterino, de mama y colorrectal en grupos de riesgo.")), /*#__PURE__*/React.createElement("div", {
    className: "odc-card",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      padding: 24,
      marginTop: 8,
      background: 'var(--accent-soft)'
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    src: "https://i.pravatar.cc/128?u=odc-team",
    size: 52
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontWeight: 700,
      color: 'var(--navy-500)'
    }
  }, "Equipo Observatorio del C\xE1ncer"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '4px 0 0',
      fontSize: 14,
      color: 'var(--ink-body)'
    }
  }, "Informaci\xF3n basada en evidencia para toda la comunidad.")), /*#__PURE__*/React.createElement(Button, {
    variant: "soft",
    size: "sm"
  }, "Seguir")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 48
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 22,
      fontWeight: 800,
      color: 'var(--navy-500)',
      margin: '0 0 24px'
    }
  }, "Art\xEDculos relacionados"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 28
    }
  }, related.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.title,
    onClick: () => onNav('article'),
    style: {
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(BlogPostCard, p))))));
}
Object.assign(window, {
  Article
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Article.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/BlogIndex.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const DSB = window.ObservatorioDelCNcerDesignSystem_6e7a7b;
const IMG = "../../assets/images/";
const POSTS = [{
  image: IMG + 'ilustracion-autoexamen-mama.png',
  badge: 'Prevención',
  date: '1 jun 2026',
  title: 'La prevención como primera línea de defensa contra el cáncer',
  description: 'Conocer los factores de riesgo y adoptar hábitos saludables marca una diferencia concreta. Te explicamos qué dice la evidencia y cómo puedes actuar desde hoy.',
  author: 'Equipo Observatorio del Cáncer',
  authorAvatar: 'https://i.pravatar.cc/128?u=odc-team'
}, {
  image: IMG + 'habitos-saludables-agenda-notas.png',
  badge: 'Estilo de vida',
  date: '24 may 2026',
  title: 'Hábitos que reducen el riesgo: qué dice la evidencia',
  description: 'Actividad física, alimentación y sueño. Pequeños cambios sostenidos que suman a lo largo del tiempo.',
  author: 'Equipo Observatorio del Cáncer',
  authorAvatar: 'https://i.pravatar.cc/128?u=odc-team'
}, {
  image: IMG + 'mujer-activa-ciudad.png',
  badge: 'Detección',
  date: '18 may 2026',
  title: 'Detección temprana: por qué el tiempo importa',
  description: 'Los programas de tamizaje permiten identificar el cáncer en etapas tratables. Conoce a qué exámenes tienes acceso.',
  author: 'Dra. Carla Fuentes',
  authorAvatar: 'https://i.pravatar.cc/128?u=odc-carla'
}, {
  image: IMG + 'profesional-salud-bienestar-integral.png',
  badge: 'Profesionales',
  date: '9 may 2026',
  title: 'Recursos y evidencia para el equipo de salud',
  description: 'Guías clínicas, datos y herramientas para acompañar a pacientes en cada etapa del proceso.',
  author: 'Equipo Observatorio del Cáncer',
  authorAvatar: 'https://i.pravatar.cc/128?u=odc-team'
}, {
  image: IMG + 'cinta-cancer-datos-tecnologia.png',
  badge: 'Datos',
  date: '2 may 2026',
  title: 'El cáncer en Chile: leer los datos con perspectiva',
  description: 'Incidencia, sobrevida y brechas de acceso. Una lectura de las cifras que orientan la política pública.',
  author: 'Equipo Observatorio del Cáncer',
  authorAvatar: 'https://i.pravatar.cc/128?u=odc-team'
}, {
  image: IMG + 'tres-generaciones-mujeres.png',
  badge: 'Genética',
  date: '25 abr 2026',
  title: 'Historia familiar y riesgo hereditario: lo que conviene saber',
  description: 'Cuándo consultar por consejería genética y qué significan los antecedentes familiares.',
  author: 'Dra. Carla Fuentes',
  authorAvatar: 'https://i.pravatar.cc/128?u=odc-carla'
}];
const CATEGORIES = ['Todos', 'Prevención', 'Detección', 'Estilo de vida', 'Datos', 'Profesionales', 'Genética'];
function BlogIndex({
  onNav
}) {
  const {
    BlogPostCard,
    Button
  } = DSB;
  const [cat, setCat] = React.useState('Todos');
  const filtered = cat === 'Todos' ? POSTS : POSTS.filter(p => p.badge === cat);
  return /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 1000,
      margin: '0 auto',
      padding: '0 24px 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '50px 0 40px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 44,
      fontWeight: 800,
      color: 'var(--navy-500)',
      margin: 0
    }
  }, "Blog"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '16px auto 0',
      maxWidth: 560,
      fontSize: 17,
      lineHeight: 1.6,
      color: 'var(--ink-body)'
    }
  }, "Informaci\xF3n basada en evidencia sobre prevenci\xF3n, detecci\xF3n y cuidado. Un puente entre la investigaci\xF3n y la comunidad.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8,
      paddingBottom: 16,
      borderBottom: '1px solid var(--border-default)',
      marginBottom: 28
    }
  }, CATEGORIES.map(c => /*#__PURE__*/React.createElement("button", {
    key: c,
    onClick: () => setCat(c),
    style: {
      padding: '7px 14px',
      borderRadius: 999,
      border: 'none',
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      fontWeight: 600,
      cursor: 'pointer',
      background: cat === c ? 'var(--navy-500)' : 'transparent',
      color: cat === c ? '#fff' : 'var(--ink-body)'
    }
  }, c))), filtered.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 40
    }
  }, /*#__PURE__*/React.createElement(BlogPostCard, _extends({}, filtered[0], {
    horizontal: true,
    href: "#",
    onClick: () => onNav('article')
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 32
    }
  }, filtered.slice(1).map(p => /*#__PURE__*/React.createElement("div", {
    key: p.title,
    onClick: () => onNav('article'),
    style: {
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(BlogPostCard, p)))));
}
Object.assign(window, {
  BlogIndex,
  POSTS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/BlogIndex.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Footer.jsx
try { (() => {
const {
  Icon
} = window.ObservatorioDelCNcerDesignSystem_6e7a7b;
function Footer() {
  const cols = [{
    title: 'Temas',
    links: ['¿Qué es el cáncer?', 'Detección temprana', 'Tratamientos', 'Derechos y acceso']
  }, {
    title: 'Recursos',
    links: ['Blog', 'Datos en Chile', 'Revista ROC', 'Para profesionales']
  }, {
    title: 'Fundación',
    links: ['Quiénes somos', 'Alianzas', 'Contacto', 'Prensa']
  }];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--surface-inverse)',
      color: '#fff',
      marginTop: 64
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '56px 24px 32px',
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logos/logo-horizontal-white.png",
    alt: "Observatorio del C\xE1ncer",
    style: {
      height: 34
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '20px 0 0',
      maxWidth: 300,
      fontSize: 14,
      lineHeight: 1.7,
      color: 'rgba(255,255,255,0.72)'
    }
  }, "Informaci\xF3n seria y confiable sobre prevenci\xF3n, educaci\xF3n y sensibilizaci\xF3n en torno al c\xE1ncer."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginTop: 20
    }
  }, ['instagram', 'linkedin', 'youtube'].map(s => /*#__PURE__*/React.createElement("a", {
    key: s,
    href: "#",
    style: {
      width: 38,
      height: 38,
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: s,
    size: 18
  }))))), cols.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.title
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      fontWeight: 800,
      textTransform: 'uppercase',
      letterSpacing: '.06em',
      color: 'var(--peach-400)',
      margin: '0 0 16px'
    }
  }, c.title), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, c.links.map(l => /*#__PURE__*/React.createElement("li", {
    key: l
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontSize: 14,
      color: 'rgba(255,255,255,0.72)'
    }
  }, l))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid rgba(255,255,255,0.12)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '20px 24px',
      fontSize: 13,
      color: 'rgba(255,255,255,0.55)'
    }
  }, "\xA9 2026 Fundaci\xF3n Observatorio del C\xE1ncer. Todos los derechos reservados.")));
}
Object.assign(window, {
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Header.jsx
try { (() => {
const {
  Button,
  IconButton,
  Icon
} = window.ObservatorioDelCNcerDesignSystem_6e7a7b;
function Header({
  current,
  onNav,
  onToggleTheme,
  theme
}) {
  const links = [{
    id: 'mama',
    label: 'Cáncer de mama'
  }, {
    id: 'blog',
    label: 'Blog'
  }, {
    id: 'article',
    label: 'Artículo'
  }];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 20,
      background: 'rgba(255,255,255,0.85)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--border-default)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      height: 68,
      display: 'flex',
      alignItems: 'center',
      gap: 24,
      padding: '0 24px'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav('mama');
    },
    style: {
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logos/logo-horizontal-navy.png",
    alt: "Observatorio del C\xE1ncer",
    style: {
      height: 30
    }
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 4,
      marginLeft: 16
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l.id,
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav(l.id);
    },
    style: {
      padding: '8px 12px',
      borderRadius: 8,
      fontSize: 14,
      fontWeight: 600,
      color: current === l.id ? 'var(--navy-500)' : 'var(--ink-body)',
      background: current === l.id ? 'var(--navy-50)' : 'transparent'
    }
  }, l.label))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "search",
    variant: "ghost",
    ariaLabel: "Buscar"
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: theme === 'mama' ? 'ribbon' : 'palette',
    variant: "soft",
    ariaLabel: "Cambiar secci\xF3n",
    onClick: onToggleTheme
  }), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "primary",
    trailingIcon: "arrow-right"
  }, "Orientaci\xF3n"))));
}
Object.assign(window, {
  Header
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/MamaHome.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const DS = window.ObservatorioDelCNcerDesignSystem_6e7a7b;
const B = "../../assets/images/";
function MamaHome({
  onNav
}) {
  const {
    Eyebrow,
    Button,
    Card,
    NavIcon,
    AudienceCard,
    TopicCard,
    StatItem
  } = DS;
  const pageContents = [{
    icon: 'book-open',
    label: '¿Qué es el cáncer de mama?'
  }, {
    icon: 'search',
    label: 'Detección y diagnóstico'
  }, {
    icon: 'hand-heart',
    label: 'Tratamientos y cuidados'
  }, {
    icon: 'shield-check',
    label: 'Derechos y acceso a la salud'
  }, {
    icon: 'users',
    label: 'Apoyo y calidad de vida'
  }, {
    icon: 'clipboard-list',
    label: 'Investigación y datos en Chile'
  }];
  const audiences = [{
    icon: 'users',
    image: B + 'p-paciente-doctor.jpg',
    flip: true,
    title: 'Soy paciente o familiar',
    description: 'Encuentra información para entender, decidir y afrontar cada etapa.'
  }, {
    icon: 'stethoscope',
    image: B + 'p-profesional.jpg',
    title: 'Soy Profesional de la Salud',
    description: 'Accede a guías, evidencia y recursos especializados para tu práctica clínica.'
  }, {
    icon: 'building-2',
    image: B + 'p-organizacion.jpg',
    title: 'Soy parte de una organización',
    description: 'Información y datos para la toma de decisiones y el trabajo colaborativo.'
  }];
  const topics = [{
    image: B + 't-subtipos.jpg',
    title: 'Subtipos',
    description: 'Triple negativo, HER2+, luminal A y luminal B.'
  }, {
    image: B + 't-deteccion.jpg',
    title: 'Detección precoz',
    description: 'Mamografía, autoexamen y controles recomendados.'
  }, {
    image: B + 't-diagnostico.jpg',
    title: 'Diagnóstico',
    description: 'Exámenes, resultados y preguntas frecuentes.'
  }, {
    image: B + 't-tratamientos.jpg',
    title: 'Tratamientos',
    description: 'Opciones de tratamiento según cada caso y etapa.'
  }];
  const stats = [{
    image: B + 'stat-people.png',
    value: '1 de cada 8',
    label: 'Mujeres será diagnosticada con cáncer de mama en su vida.'
  }, {
    image: B + 'stat-diagram.png',
    value: '5.333',
    label: 'Nuevos casos en Chile cada año.'
  }, {
    image: B + 'stat-bed.png',
    value: '1ª causa',
    label: 'De muerte por cáncer en mujeres en Chile.'
  }, {
    image: B + 'stat-calendar.png',
    value: '+90%',
    label: 'De sobrevida si se detecta en etapas tempranas.'
  }];
  return /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      background: '#fff',
      paddingBottom: 96
    }
  }, /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '48px 80px 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 48,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Hub de c\xE1ncer de mama"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: '24px 0 0',
      maxWidth: 520,
      fontSize: 48,
      fontWeight: 800,
      lineHeight: 1.1,
      color: 'var(--navy-500)'
    }
  }, "Informaci\xF3n confiable para cada etapa"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '28px 0 0',
      maxWidth: 440,
      fontSize: 16,
      lineHeight: 1.65,
      color: 'var(--ink-body)'
    }
  }, "Encuentra informaci\xF3n clara y actualizada sobre prevenci\xF3n, diagn\xF3stico, tratamientos, derechos y apoyo. Nuestro contenido est\xE1 desarrollado y revisado por especialistas."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 12,
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    trailingIcon: "arrow-right"
  }, "Orientaci\xF3n y apoyo"), /*#__PURE__*/React.createElement(Button, {
    variant: "soft",
    size: "lg",
    trailingIcon: "arrow-right"
  }, "Reg\xEDstrate en el censo"))), /*#__PURE__*/React.createElement("img", {
    src: B + 'p-paciente.jpg',
    alt: "",
    style: {
      width: '100%',
      height: 460,
      objectFit: 'cover'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 64,
      padding: '16px 80px 0'
    }
  }, /*#__PURE__*/React.createElement(Card, {
    padding: 32
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      letterSpacing: '0.04em',
      color: 'var(--navy-500)',
      margin: 0
    }
  }, "En esta p\xE1gina"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 32,
      display: 'grid',
      gridTemplateColumns: 'repeat(6, 1fr)',
      gap: '40px 16px'
    }
  }, pageContents.map(i => /*#__PURE__*/React.createElement(NavIcon, {
    key: i.label,
    icon: i.icon,
    label: i.label
  })))), /*#__PURE__*/React.createElement(Section, {
    title: "Informaci\xF3n para ti",
    subtitle: "Selecciona tu perfil para acceder a contenido y recursos relevantes."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 24
    }
  }, audiences.map(c => /*#__PURE__*/React.createElement(AudienceCard, _extends({
    key: c.title
  }, c, {
    onNav: onNav
  }))))), /*#__PURE__*/React.createElement(Section, {
    title: "Temas clave",
    subtitle: "Explora los contenidos m\xE1s consultados sobre c\xE1ncer de mama."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 24
    }
  }, topics.map(t => /*#__PURE__*/React.createElement(TopicCard, _extends({
    key: t.title
  }, t))))), /*#__PURE__*/React.createElement(Section, {
    title: "Datos y realidad en Chile",
    subtitle: "Informaci\xF3n actualizada para comprender el impacto del c\xE1ncer de mama.",
    action: /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      trailingIcon: "arrow-right"
    }, "Ver m\xE1s datos")
  }, /*#__PURE__*/React.createElement(Card, {
    padding: 40
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 40
    }
  }, stats.map(s => /*#__PURE__*/React.createElement(StatItem, _extends({
    key: s.value
  }, s))))), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 24,
      fontSize: 12,
      color: 'var(--ink-faint)'
    }
  }, "(Fuente: Globocan 2022)"))));
}
function Section({
  title,
  subtitle,
  action,
  children
}) {
  return /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 24,
      fontWeight: 800,
      color: 'var(--navy-500)',
      margin: 0
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '8px 0 0',
      fontSize: 14,
      color: 'var(--ink-body)'
    }
  }, subtitle)), action), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 24
    }
  }, children));
}
Object.assign(window, {
  MamaHome
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/MamaHome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/doc-page.js
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)
// Copied omelette starter. Re-running copy_starter_component with this kind overwrites this file with the latest version (page content is unaffected).
/* BEGIN USAGE */
/**
 * <doc-page> — paged-document shell for printable HTML.
 *
 * FIRST, decide how the document paginates — up front, before building:
 *
 * - FLOWING document (the default): write the whole document as one
 *   normal HTML flow inside <doc-page>; the browser's print engine
 *   splits it onto pages at export. Use for long-form documents with a
 *   single text flow: reports, memos, letters, essays.
 * - EXPLICIT pagination: a fixed set of pre-paginated pages, one
 *   <section class="page"> child per page. Use when the user asks for a
 *   specific page count, or the design implies one: a one-page resume, a
 *   two-sided flier, a poster, a certificate, a brochure — any richly
 *   laid-out document without a single text flow.
 * - If in doubt, ask the user as part of the build.
 *
 * PAGE SIZING — paper differs by country (letter vs A4), so the printed
 * sheet is not one fixed truth:
 * - FLOWING documents pin NO paper size: the print engine paginates
 *   onto the user's real paper, and the content reflows to it.
 * - EXPLICITLY PAGINATED documents print each page at a FIXED page box
 *   with overflow hidden — letter by default, size="a4" for a clearly
 *   metric user, the user's chosen paper when they export. Design each
 *   page to FILL that box, fitting letter and A4 alike without overlap.
 * - width/height pin an explicit fixed size, ONLY when the user gives
 *   one.
 * Never write your own @page rule or hard-code paper dimensions in the
 * content.
 *
 * Sizing modes (attributes):
 *   (none)                      — portrait: flowing docs use the user's
 *           paper; explicitly paginated pages use the named size box
 *           (letter unless size="a4")
 *   orientation="landscape"     — the same, landscape
 *   width / height              — explicit fixed size, ONLY when the user
 *           gives one (e.g. width="22in" height="30in" for a 22×30
 *           poster): the page IS the design's size, printed at true
 *           dimensions (or scaled onto the user's paper at print time).
 *           Any absolute CSS length: px/in/mm/cm/pt/pc.
 * The component announces the chosen mode to the host app at runtime (a
 * meta tag it injects), so the print path can inject the user's true
 * paper size.
 *
 * On screen the document renders on a desk background: a flowing
 * document as one tall scrolling sheet (Google Docs' pageless view);
 * explicitly paginated documents as one card per page.
 *
 * EXPLICIT pagination usage:
 *   <style>doc-page:not(:defined){visibility:hidden}</style>
 *   <doc-page>
 *     <section class="page" id="p1">…one page's design…</section>
 *     <section class="page" id="p2">…</section>
 *   </doc-page>
 *   <script src="doc-page.js"><\/script>
 * How the page box works, concretely: each .page prints as ONE full-bleed
 * sheet at a FIXED physical size — letter by default (set size="a4" for
 * a clearly metric user), the user's chosen paper when they export —
 * with overflow hidden. Nothing scrolls and nothing reflows onto a next
 * sheet: content that misses the box is CLIPPED. Design each page to
 * FILL that page box, and to fit it — letter and A4 alike — without
 * overlap. Each page is a size container; don't size anything in
 * viewport units (they track the window, not the page), and never set
 * width or height on the .page section itself (the component sizes the
 * page box; an authored height like 100% is meaningless at print and is
 * overridden). The component owns the page box, the screen card chrome,
 * and the page breaks (never add your own break-before/after). Don't mix
 * .page sections with flowing content or header/footer slots in the same
 * document.
 *
 * FLOWING usage:
 *   <style>doc-page:not(:defined){visibility:hidden}</style>
 *   <doc-page margin="0.75in">
 *     <h1>Title</h1>
 *     <p>…body…</p>
 *   </doc-page>
 *   <script src="doc-page.js"><\/script>
 * There is no manual page-splitting — the browser's print engine
 * paginates at export. Standard break-hygiene rules (`break-inside:
 * avoid` on figures, code blocks, images and table rows; `orphans/
 * widows: 3`) are applied so paragraphs and groups split cleanly. On
 * screen and at print, headings default to `text-wrap: balance` and
 * body text to `text-wrap: pretty`; the defaults have zero specificity,
 * so any text-wrap you declare wins.
 *
 * Other attributes:
 *   size    — letter | a4 | legal (default letter). Flowing documents:
 *           preview proportion only — it does NOT pin their printed
 *           paper (the print dialog's paper governs); leave it alone
 *           there. Explicitly paginated documents: it sets the page box
 *           the cards and the pinned @page share (the export dialog's
 *           choice overrides both at print) — set size="a4" for a
 *           clearly metric user. Scaled-fit: names the sheet the fit is
 *           computed against, same a4-for-metric-users advice.
 *   content-width / content-height — the design's own fixed dimensions
 *           (CSS lengths), for scaling a fixed-size design ONTO the
 *           named sheet: content lays out at exactly this size, and the
 *           component scales it to fit that sheet's printable area
 *           (centered horizontally, top-aligned; the export dialog
 *           re-fits to the user's actual paper choice where available).
 *           Both must be set; they do not change the page box. For pages
 *           WITHOUT running header/footer slots.
 *   margin  — printable inset on every page of a FLOWING document
 *           (default 0.75in); margin="0" makes pages full-bleed.
 *           Explicitly paginated pages are always full-bleed.
 *
 * Running header/footer (flowing documents only): give an element
 * `slot="header"` or `slot="footer"` and it repeats on every printed
 * page via `position: fixed`. To keep body text from sliding under it,
 * the component prints inside a single-cell table whose <thead>/<tfoot>
 * are spacers sized to the header/footer height — browsers repeat
 * thead/tfoot on every page, so each sheet's content starts below the
 * header and ends above the footer. On screen the header/footer render
 * once at the top/bottom of the sheet.
 *
 * At print the component injects `@page { margin: 0 }` (which leaves
 * Chrome no margin box to draw its date/URL/page-count header in) and
 * moves the visual margin onto the sheet's own padding. It also marks
 * the document as owning its print CSS (a
 * `meta[name="omelette-owns-print"]` it injects at runtime), so the
 * PDF export never injects page-geometry CSS of its own on top.
 *
 * Print best practices for the content you author:
 * - Multi-column text: use CSS columns (`column-count` +
 *   `column-gap`), never side-by-side flex/grid columns — only real
 *   CSS columns flow and break across pages. `column-span: all` lets
 *   a heading span the columns; `hyphens: auto` (needs `lang` on
 *   the html element) keeps narrow columns readable.
 * - Page breaks in flowing documents: `break-before: page` on an
 *   element that must start a new page (a chapter, an appendix). Add
 *   your own kept-together blocks (callouts, stat tiles, cards) to a
 *   `break-inside: avoid` rule, and keep each one shorter than a page.
 * - Extend `orphans: 3; widows: 3` to any custom text blocks you add
 *   (p and li are covered by default).
 * - Give long tables a <thead> — browsers repeat it on every printed
 *   page.
 * - No `position: fixed`/`sticky` and no viewport units in content:
 *   fixed elements stamp every printed page (running headers/footers go
 *   in the component's slots) and `100vh` mis-sizes at print.
 *
 * Author content as static HTML so the user can click-to-edit any text
 * directly. Do not set width/padding/background on the document body —
 * the component owns the sheet box.
 */
/* END USAGE */

(() => {
  const PAPER = {
    letter: ['8.5in', '11in'],
    a4: ['210mm', '297mm'],
    legal: ['8.5in', '14in']
  };
  const CSS_LENGTH = /^\d+(\.\d+)?(px|in|mm|cm|pt|pc)$/;
  // Unitless "0" is a valid CSS length and the natural way to write
  // margin="0"; normalise it to 0px so max()/calc() (which reject a bare
  // number) keep working.
  const safeLen = (v, fb) => {
    v = (v || '').trim();
    return v === '0' ? '0px' : CSS_LENGTH.test(v) ? v : fb;
  };
  // WebKit (Safari and every iOS browser shell) never repeats a table's
  // thead/tfoot on printed pages (WebKit bug 17205), so the spacer-borne
  // vertical margins of a FLOWING document reach only the first page
  // there. Engine check, not browser check: vendor is 'Apple Computer,
  // Inc.' exactly for WebKit and 'Google Inc.' for Blink.
  const WK_PRINT = /apple/i.test(navigator.vendor || '');
  // CSS length → px number (CSS absolute units are exact: 1in = 96px).
  // Returns NaN for anything safeLen would reject — callers gate on it.
  const PX_PER = {
    px: 1,
    in: 96,
    mm: 96 / 25.4,
    cm: 96 / 2.54,
    pt: 96 / 72,
    pc: 16
  };
  const toPx = v => {
    const m = /^(\d+(?:\.\d+)?)(px|in|mm|cm|pt|pc)$/.exec((v || '').trim());
    return m ? parseFloat(m[1]) * PX_PER[m[2]] : NaN;
  };
  const stylesheet = `
    :host {
      position: relative;
      display: block;
      /* When the viewport is narrower than the page, grow to wrap the
       * sheet (plus this padding) instead of staying viewport-width, so
       * the desk background and right margin reach the sheet's far edge
       * in the horizontal scroll. */
      min-width: max-content;
      min-height: 100vh;
      background: #f5f5f4;
      padding: 48px 24px;
      box-sizing: border-box;
      font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
      --doc-page-w: 8.5in;
      --doc-page-h: 11in;
      --doc-page-margin: 0.75in;
      --doc-hdr-h: 0px;
      --doc-ftr-h: 0px;
      --doc-hdr-pad: 0px;
      --doc-ftr-pad: 0px;
    }
    .sheet {
      width: var(--doc-page-w);
      margin: 0 auto;
      background: #fff;
      box-shadow: 0 2px 10px rgba(20, 20, 19, 0.12);
      border-radius: 7px;
      box-sizing: border-box;
      padding: var(--doc-page-margin);
    }
    .frame { width: 100%; border-collapse: collapse; }
    /* Scaled-fit mode (content-width/content-height): the inner .fit box
     * lays the content out at its authored fixed size and scales it onto
     * the printable area; .fit-box reserves the scaled footprint in flow
     * (transforms don't affect layout) and centers it. Without the mode,
     * both divs are unstyled block pass-throughs. */
    /* Explicit pagination: direct .page children are the pages. The sheet
     * becomes a transparent stack and each page carries the card look on
     * screen; at print each page is exactly one full-bleed sheet. The
     * ::slotted defaults are deliberately weak (document CSS wins), so
     * authored page styling can override any of this. */
    .sheet.paginated {
      background: transparent;
      box-shadow: none;
      border-radius: 0;
      padding: 0;
    }
    .paginated ::slotted(.page) {
      position: relative;
      display: block;
      width: 100%;
      aspect-ratio: var(--doc-page-ar);
      container-type: size;
      overflow: hidden;
      box-sizing: border-box;
      background: #fff;
      border-radius: 7px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
      print-color-adjust: exact;
      -webkit-print-color-adjust: exact;
      break-inside: avoid;
    }
    .paginated ::slotted(.page:not(:first-child)) { margin-top: 1rem; }
    @media print {
      .sheet.paginated { padding: 0; }
      /* The flowing-document vertical inset lives on the repeating
       * thead/tfoot spacers, not the sheet padding — they must go too,
       * or each full-sheet .page is pushed ~margin down and spills onto
       * a second sheet. Paginated pages are full-bleed by definition
       * (content owns its insets). */
      .sheet.paginated .hdr-space,
      .sheet.paginated .ftr-space { height: 0; }
      .paginated ::slotted(.page) {
        border-radius: 0 !important;
        box-shadow: none !important;
        margin: 0 !important;
        /* Physical page-box sizing, no viewport units: Safari resolves
         * 100vh against the window, not the page box, so a vh-sized card
         * paginates wrong there. --doc-page-w/h are the named size by
         * default and are overridden to the user's chosen paper by the
         * export path, so every card is exactly one sheet either way.
         * Width + height (same source values as @page size) rather than
         * width + aspect-ratio: the ratio is a 6-decimal rounding of the
         * same division, and a few millionths of overflow would spill a
         * blank sheet after every page. The screen-only aspect-ratio
         * (preview proportions) must not leak into print. cqh typography
         * tracks the same box.
         *
         * Every declaration is !important: per CSS Scoping, unimportant
         * shadow ::slotted rules LOSE to the document context, so a page
         * section's authored inline style would silently beat this print
         * geometry. A model-authored height:100% did exactly that — the
         * percentage resolves as auto in the all-auto print ancestry, the
         * base rule's size containment turns auto into ZERO, and
         * overflow:hidden then paints nothing: a blank PDF with perfect
         * page boxes. At print the component's geometry is the design's
         * whole contract, so it must win over any authored sizing. */
        aspect-ratio: auto !important;
        width: var(--doc-page-w) !important;
        height: var(--doc-page-h) !important;
        overflow: hidden !important;
      }
      .paginated ::slotted(.page:not(:first-child)) {
        break-before: page !important;
        margin-top: 0 !important;
      }
    }
    .fit-mode .fit-box {
      width: calc(var(--doc-fit-w) * var(--doc-fit-scale));
      height: calc(var(--doc-fit-h) * var(--doc-fit-scale));
      margin: 0 auto;
      break-inside: avoid;
    }
    .fit-mode .fit {
      width: var(--doc-fit-w);
      height: var(--doc-fit-h);
      transform: scale(var(--doc-fit-scale));
      transform-origin: top left;
    }
    .frame td, .frame th { padding: 0; text-align: left; font-weight: inherit; }
    .hdr-space { height: var(--doc-hdr-h); }
    .ftr-space { height: var(--doc-ftr-h); }
    ::slotted([slot="header"]),
    ::slotted([slot="footer"]) { display: block; box-sizing: border-box; }
    @media print {
      :host { background: none; padding: 0; min-width: 0; min-height: 0; }
      .sheet {
        width: auto; margin: 0; box-shadow: none; border-radius: 0;
        padding: 0 var(--doc-page-margin);
      }
      /* The thead/tfoot spacers repeat on every page, so they carry the
       * vertical page margin (which the sheet's own padding cannot, since
       * that padding is consumed once on the first/last page). The running
       * header/footer are fixed inside that band. */
      /* The 0.35in is breathing room between a running header/footer and
       * the body; without one the spacer is exactly the page margin, so a
       * margin="0" full-bleed document gets truly full-bleed pages. */
      .hdr-space { height: max(var(--doc-page-margin), calc(var(--doc-hdr-h) + var(--doc-hdr-pad))); }
      .ftr-space { height: max(var(--doc-page-margin), calc(var(--doc-ftr-h) + var(--doc-ftr-pad))); }
      /* WebKit flowing documents: @page carries the vertical margin (see
       * _syncPrintPageRule), so the spacers keep only whatever a running
       * header/footer needs BEYOND it — page 1 would otherwise double its
       * top inset. Paginated sheets already zero their spacers above. */
      .sheet.wk-print:not(.paginated) .hdr-space { height: max(0px, calc(max(var(--doc-page-margin), calc(var(--doc-hdr-h) + var(--doc-hdr-pad))) - var(--doc-page-margin))); }
      .sheet.wk-print:not(.paginated) .ftr-space { height: max(0px, calc(max(var(--doc-page-margin), calc(var(--doc-ftr-h) + var(--doc-ftr-pad))) - var(--doc-page-margin))); }
      ::slotted([slot="header"]) {
        position: fixed; top: 0; left: 0; right: 0; margin: 0;
        padding: calc(var(--doc-page-margin) * 0.45) var(--doc-page-margin) 0;
      }
      ::slotted([slot="footer"]) {
        position: fixed; bottom: 0; left: 0; right: 0; margin: 0;
        padding: 0 var(--doc-page-margin) calc(var(--doc-page-margin) * 0.45);
      }
    }
  `;
  class DocPage extends HTMLElement {
    static get observedAttributes() {
      return ['size', 'width', 'height', 'margin', 'orientation', 'content-width', 'content-height'];
    }
    constructor() {
      super();
      this._root = this.attachShadow({
        mode: 'open'
      });
      this._mo = typeof MutationObserver === 'function' ? new MutationObserver(() => this._scheduleMeasure()) : null;
    }

    /** The named paper's [w, h], swapped when orientation="landscape".
     *  Only the named size swaps — explicit width/height are exact values
     *  the author already oriented. */
    _paperSize() {
      const named = PAPER[(this.getAttribute('size') || '').toLowerCase()] || PAPER.letter;
      const landscape = (this.getAttribute('orientation') || '').trim().toLowerCase() === 'landscape';
      return landscape ? [named[1], named[0]] : named;
    }
    get pageWidth() {
      return safeLen(this.getAttribute('width'), this._paperSize()[0]);
    }
    get pageHeight() {
      return safeLen(this.getAttribute('height'), this._paperSize()[1]);
    }
    get pageMargin() {
      return safeLen(this.getAttribute('margin'), '0.75in');
    }

    /** Scaled-fit mode's content box [w, h] as CSS lengths, or null when
     *  the mode is off (either attribute missing/invalid/zero — a partial
     *  declaration falls back to normal flow rather than guessing). */
    _contentFit() {
      const w = safeLen(this.getAttribute('content-width'), null);
      const h = safeLen(this.getAttribute('content-height'), null);
      if (!w || !h) return null;
      const wPx = toPx(w),
        hPx = toPx(h);
      return wPx > 0 && hPx > 0 ? [w, h, wPx, hPx] : null;
    }
    connectedCallback() {
      if (!this._sheet) this._render();
      this._syncSize();
      this._syncPrintPageRule();
      this._ensureTextWrapDefaults();
      this._ensureOwnsPrintMeta();
      this._syncFixedSizeMeta();
      this._syncPrintSizingMeta();
      if (this._mo) this._mo.observe(this, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true
      });
      this._onResize = () => this._scheduleMeasure();
      window.addEventListener('resize', this._onResize);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => this._scheduleMeasure());
      }
      this._scheduleMeasure();
    }
    disconnectedCallback() {
      window.removeEventListener('resize', this._onResize);
      if (this._mo) this._mo.disconnect();
      if (this._raf) {
        cancelAnimationFrame(this._raf);
        this._raf = null;
      }
      // Drop the head rules when the last doc-page leaves, so a deleted
      // document's @page geometry and text-wrap defaults can't apply to
      // whatever replaces it.
      const survivor = document.querySelector('doc-page');
      if (!survivor) {
        ['doc-page-print', 'doc-page-text-wrap', 'doc-page-owns-print', 'doc-page-fixed-size', 'doc-page-print-sizing'].forEach(id => {
          const tag = document.getElementById(id);
          if (tag) tag.remove();
        });
        // A live deck-stage deferred its own print-sizing meta to ours —
        // hand the page-global meta over so the deck isn't left unmarked.
        const deck = document.querySelector('deck-stage');
        if (deck && typeof deck._ensurePrintSizingMeta === 'function') {
          deck._ensurePrintSizingMeta();
        }
      } else {
        // A departed owner hands each page-global meta to whatever
        // doc-page remains (or it's removed).
        if (typeof survivor._syncFixedSizeMeta === 'function') {
          survivor._syncFixedSizeMeta();
        }
        if (typeof survivor._syncPrintSizingMeta === 'function') {
          survivor._syncPrintSizingMeta();
        }
      }
    }
    attributeChangedCallback() {
      if (!this._sheet) return;
      this._syncSize();
      this._syncPrintPageRule();
      this._syncFixedSizeMeta();
      this._syncPrintSizingMeta();
      this._scheduleMeasure();
    }
    _render() {
      this._root.innerHTML = `
        <style>${stylesheet}</style>
        <style id="vars"></style>
        <div class="sheet" data-screen-label="Document">
          <table class="frame" role="presentation">
            <thead><tr><th><div class="hdr-space"><slot name="header"></slot></div></th></tr></thead>
            <tbody><tr><td class="body"><div class="fit-box"><div class="fit"><slot></slot></div></div></td></tr></tbody>
            <tfoot><tr><td><div class="ftr-space"><slot name="footer"></slot></div></td></tr></tfoot>
          </table>
        </div>`;
      this._sheet = this._root.querySelector('.sheet');
      this._vars = this._root.getElementById('vars');
    }

    /** Runtime sizing lives in a shadow <style> :host rule, never on the
     *  light-DOM host element, so serialize-persist can't write it back. */
    _syncSize(hdrH, ftrH) {
      // Scaled-fit mode: content at its authored size, scaled onto the
      // printable area (page minus margins on both axes). The factor is a
      // plain number var so calc(length * number) stays valid; 4 decimals
      // keeps the shadow style stable across re-measures. Upscaling is
      // allowed — print transforms are vector, so text and CSS stay crisp
      // (raster images soften, which the catalog bullet warns about).
      const fit = this._contentFit();
      let fitVars = '';
      if (fit) {
        const marginPx = toPx(this.pageMargin) || 0;
        const availW = toPx(this.pageWidth) - 2 * marginPx;
        const availH = toPx(this.pageHeight) - 2 * marginPx;
        const scale = Math.min(availW / fit[2], availH / fit[3]);
        if (scale > 0 && Number.isFinite(scale)) {
          fitVars = '--doc-fit-w:' + fit[0] + ';' + '--doc-fit-h:' + fit[1] + ';' + '--doc-fit-scale:' + scale.toFixed(4) + ';';
        }
      }
      this._sheet.classList.toggle('fit-mode', !!fitVars);
      // Numeric w/h ratio for the paginated page cards' aspect-ratio —
      // aspect-ratio takes a number, not a length ratio, so compute it
      // here (CSS length division isn't portable). 6 decimals keeps the
      // shadow style stable across re-syncs.
      const arW = toPx(this.pageWidth);
      const arH = toPx(this.pageHeight);
      const ar = arW > 0 && arH > 0 ? (arW / arH).toFixed(6) : '0.772727';
      this._vars.textContent = ':host{' + fitVars + '--doc-page-ar:' + ar + ';' + '--doc-page-w:' + this.pageWidth + ';' + '--doc-page-h:' + this.pageHeight + ';' + '--doc-page-margin:' + this.pageMargin + ';' + '--doc-hdr-h:' + (hdrH || 0) + 'px;' + '--doc-ftr-h:' + (ftrH || 0) + 'px;' + '--doc-hdr-pad:' + (hdrH ? '0.35in' : '0px') + ';' + '--doc-ftr-pad:' + (ftrH ? '0.35in' : '0px') + '}';
    }

    /** @page is a no-op inside shadow DOM, so the rule lives in <head>.
     *  Re-appended on every sync so it stays last in source order — the
     *  @page cascade is source-order per descriptor, so this rule wins
     *  over any other @page rule in the document.
     *
     *  The @page SIZE is pinned where the page box IS part of the design:
     *  explicit-fixed-size mode (width + height authored), scaled-fit
     *  mode (the named sheet the fit targets), and explicit pagination
     *  (the named size the cards share — so card and sheet agree on
     *  every print path, and the export path's chosen paper overrides
     *  BOTH with one later rule). For FLOWING documents no paper size is
     *  emitted at all — the true size comes from the user's preference,
     *  injected by the export path or chosen in the print dialog — so a
     *  flowing document never fights the paper it lands on.
     *  margin: 0 is emitted in every mode: it leaves Chrome no margin box
     *  to draw its date/URL/page-count header in, and the visual margin
     *  lives on the sheet's own padding. */
    _syncPrintPageRule() {
      const id = 'doc-page-print';
      let tag = document.getElementById(id);
      if (!tag) {
        tag = document.createElement('style');
        tag.id = id;
      }
      document.head.appendChild(tag);
      // Three print-geometry regimes:
      // - true-size: the page IS the design — pin its exact size.
      // - scaled-fit (content-width/height): the fit factor is computed
      //   against the NAMED paper's printable area, so that paper must
      //   stay pinned or the scaled content overflows a smaller sheet
      //   (the export path re-fits and re-pins at print time on top).
      // - default modes: no paper size — but landscape still needs the
      //   paper-agnostic 'size: landscape' keyword, because the size
      //   descriptor is what carries orientation; without it a landscape
      //   document prints portrait whenever nothing injects a size.
      const landscape = (this.getAttribute('orientation') || '').trim().toLowerCase() === 'landscape';
      // Explicit pagination pins the page box to the SAME values that
      // size the cards (the named size by default, the export path's
      // chosen paper when its later rule overrides both) — card and
      // sheet agree on every print path, and a mismatched real paper
      // shrinks-to-fit in the dialog instead of clipping a Letter card
      // on A4. Declared before the paginated read below so both derive
      // from one check.
      const paginatedNow = this.querySelector(':scope > .page') !== null;
      const sizeDescriptor = this._trueSizePx() ? 'size: ' + this.pageWidth + ' ' + this.pageHeight + '; ' : this._contentFit() ? 'size: ' + this.pageWidth + ' ' + this.pageHeight + '; ' : paginatedNow ? 'size: ' + this.pageWidth + ' ' + this.pageHeight + '; ' : landscape ? 'size: landscape; ' : '';
      // WebKit never repeats the thead/tfoot spacers that carry a flowing
      // document's vertical page margins (see WK_PRINT above), so pages
      // after the first print edge-to-edge there. Carry the VERTICAL
      // margins on @page for WebKit instead, and the shadow print CSS
      // trims the first-page spacers by the same amount (.sheet.wk-print
      // rules). Horizontal inset stays on the sheet's own padding in
      // every engine. Blink keeps margin: 0 (a nonzero margin there
      // re-opens the box Chrome draws its header furniture in). One cost,
      // learned in testing: Safari's own date/URL headers are a USER
      // dialog setting ("Print headers and footers") that renders in the
      // margin area when room exists — margin: 0 only suppressed it by
      // leaving no room, and no CSS controls it. The export dialog's
      // Safari guide teaches turning the setting off for flowing
      // documents. Explicitly paginated and fixed-size documents keep
      // margin: 0 everywhere: their pages ARE the sheet.
      const wkFlowing = WK_PRINT && !paginatedNow && !this._trueSizePx() && !this._contentFit();
      const marginDescriptor = wkFlowing ? 'margin: ' + this.pageMargin + ' 0; ' : 'margin: 0; ';
      // Shadow-internal marker (never serialized), kept in lockstep with
      // the @page decision above: the print CSS trims the first-page
      // spacers ONLY while @page actually carries the margins — a
      // true-size or scaled-fit sheet keeps margin: 0 and must keep its
      // spacers too. Re-synced here so attribute changes and pagination
      // flips move both together.
      if (this._sheet) this._sheet.classList.toggle('wk-print', wkFlowing);
      tag.textContent = '@page { ' + sizeDescriptor + marginDescriptor + '} ' + '@media print { html, body { margin: 0 !important; padding: 0 !important; background: none !important; height: auto !important; overflow: visible !important; } ' + 'h1,h2,h3,h4,h5,h6 { break-after: avoid; } ' + 'figure,pre,blockquote,img,svg,tr { break-inside: avoid; } ' + 'p,li { orphans: 3; widows: 3; } ' + '* { -webkit-print-color-adjust: exact; print-color-adjust: exact; ' + 'backdrop-filter: none !important; -webkit-backdrop-filter: none !important; } ' + '*, *::before, *::after { animation-delay: -99s !important; animation-duration: .001s !important; ' + 'animation-iteration-count: 1 !important; animation-fill-mode: both !important; ' + 'animation-play-state: running !important; transition-duration: 0s !important; } }';
    }

    /** Typographic defaults for document text: balance headings, avoid
     *  widowed/orphaned words in body copy (browsers without text-wrap
     *  support drop the declarations). Zero-specificity via :where() so
     *  any text-wrap authored on those elements wins; document-level so the
     *  rules reach the slotted (light DOM) content — shadow styles can't.
     *  data-omelette-injected marks the tag for the host editor to strip
     *  at serialize, so it is never written back as authored source. */
    _ensureTextWrapDefaults() {
      if (document.getElementById('doc-page-text-wrap')) return;
      const tag = document.createElement('style');
      tag.id = 'doc-page-text-wrap';
      tag.setAttribute('data-omelette-injected', '');
      tag.textContent = ':where(h1,h2,h3,h4,h5,h6){text-wrap:balance}' + ':where(p,li,blockquote,figcaption){text-wrap:pretty}';
      document.head.appendChild(tag);
    }

    /** Declares that this document owns its print CSS. The instant-PDF
     *  export checks for the meta by NAME PRESENCE alone (content is
     *  ignored) and skips its automatic print-CSS injections, so the
     *  component's @page geometry is never overridden by a heuristic.
     *  data-omelette-injected keeps it out of serialized source. */
    _ensureOwnsPrintMeta() {
      if (document.getElementById('doc-page-owns-print')) return;
      const tag = document.createElement('meta');
      tag.id = 'doc-page-owns-print';
      tag.name = 'omelette-owns-print';
      tag.content = 'true';
      tag.setAttribute('data-omelette-injected', '');
      document.head.appendChild(tag);
    }

    /** This page's valid true-size page box (explicit width AND height)
     *  as [w, h] px ints, or null when the mode is off. */
    _trueSizePx() {
      if (!safeLen(this.getAttribute('width'), null) || !safeLen(this.getAttribute('height'), null)) return null;
      const w = Math.round(toPx(this.pageWidth));
      const h = Math.round(toPx(this.pageHeight));
      return w > 0 && h > 0 ? [w, h] : null;
    }

    /** True-size pages (explicit width AND height) also declare the page
     *  box as the preview size: the in-app preview reads
     *  meta[name="omelette-fixed-size"] (content "W,H" in px ints) and
     *  scales the sheet into view — without it an 18in poster previews at
     *  true size with scrollbars. Never overrides an author-set meta
     *  (only the component's own id is managed). The meta is page-global
     *  while doc-page instances are not, so every sync recomputes the
     *  page-wide owner — the first connected true-size doc-page — and a
     *  non-true-size sibling's sync can never delete the owner's meta.
     *  Removed when no true-size page remains (the owner's disconnect
     *  re-syncs via any survivor) or when an author-set meta exists. */
    _syncFixedSizeMeta() {
      const id = 'doc-page-fixed-size';
      const own = document.getElementById(id);
      const authored = document.querySelector('meta[name="omelette-fixed-size"]:not([data-omelette-injected])');
      // The page-wide owner, not this instance: an upgraded true-size page
      // anywhere in the document keeps the meta alive and sized.
      let box = null;
      for (const el of document.querySelectorAll('doc-page')) {
        box = typeof el._trueSizePx === 'function' ? el._trueSizePx() : null;
        if (box) break;
      }
      if (!box || authored) {
        if (own) own.remove();
        return;
      }
      const tag = own || document.createElement('meta');
      tag.id = id;
      tag.name = 'omelette-fixed-size';
      tag.content = box[0] + ',' + box[1];
      tag.setAttribute('data-omelette-injected', '');
      if (!own) document.head.appendChild(tag);
    }

    /** This page's print-sizing mode: 'fixed' when an explicit width AND
     *  height are authored (the page is the design's own size), else the
     *  default paper in the authored orientation. */
    _printSizingMode() {
      if (this._trueSizePx()) return 'fixed';
      const landscape = (this.getAttribute('orientation') || '').trim().toLowerCase() === 'landscape';
      return landscape ? 'default-landscape' : 'default-portrait';
    }

    /** Announces the print-sizing mode to the host app:
     *  meta[name="omelette-print-sizing"] with content 'default-portrait',
     *  'default-landscape', or 'fixed' (fixed pages also carry the
     *  omelette-fixed-size meta with the page box in px). The export path
     *  probes it to decide what true paper size to inject at print time —
     *  in the default modes the component emits no paper size of its own.
     *  Same page-global ownership rules as the fixed-size meta above:
     *  first connected doc-page owns it, an authored meta is never
     *  overridden, removed when no doc-page remains. */
    _syncPrintSizingMeta() {
      const id = 'doc-page-print-sizing';
      const own = document.getElementById(id);
      const authored = document.querySelector('meta[name="omelette-print-sizing"]:not([data-omelette-injected])');
      // A fixed page wins outright (mirroring the fixed-size loop above,
      // so the two metas can never contradict each other in a mixed
      // multi-page document); otherwise the first page's mode holds.
      let mode = null;
      for (const el of document.querySelectorAll('doc-page')) {
        if (typeof el._printSizingMode !== 'function') continue;
        const m = el._printSizingMode();
        if (m === 'fixed') {
          mode = m;
          break;
        }
        if (mode === null) mode = m;
      }
      if (!mode || authored) {
        if (own) own.remove();
        return;
      }
      // A deck-stage that connected first injected its own meta and
      // defers to any existing one — take it over, or the document ends
      // up with two conflicting injected metas (a doc-page page is the
      // document; the deck re-ensures its meta if every doc-page leaves).
      const deckMeta = document.getElementById('deck-stage-print-sizing');
      if (deckMeta) deckMeta.remove();
      const tag = own || document.createElement('meta');
      tag.id = id;
      tag.name = 'omelette-print-sizing';
      tag.content = mode;
      tag.setAttribute('data-omelette-injected', '');
      if (!own) document.head.appendChild(tag);
    }
    _scheduleMeasure() {
      if (this._raf) return;
      this._raf = requestAnimationFrame(() => {
        this._raf = null;
        this._measure();
      });
    }

    /** Slot heights feed the print spacers (--doc-hdr-h / --doc-ftr-h), so
     *  they re-measure on content mutation, resize, and font load. The
     *  same pass detects explicit pagination (direct .page children) and
     *  toggles the sheet between the flowing-document card and the
     *  page-per-card stack — content edits can add or remove pages at any
     *  time, so this tracks the same mutations the measurement does. */
    _measure() {
      const hdr = this.querySelector(':scope > [slot="header"]');
      const ftr = this.querySelector(':scope > [slot="footer"]');
      const wasPaginated = this._sheet.classList.contains('paginated');
      this._sheet.classList.toggle('paginated', this.querySelector(':scope > .page') !== null);
      // The WebKit @page margin is flowing-only, so a pagination flip
      // must re-emit the rule (content edits can add or remove .page
      // sections at any time).
      if (this._sheet.classList.contains('paginated') !== wasPaginated) {
        this._syncPrintPageRule();
      }
      this._syncSize(hdr ? hdr.offsetHeight : 0, ftr ? ftr.offsetHeight : 0);
    }
  }
  if (!customElements.get('doc-page')) {
    customElements.define('doc-page', DocPage);
  }
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/doc-page.js", error: String((e && e.message) || e) }); }

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.AudienceCard = __ds_scope.AudienceCard;

__ds_ns.BlogPostCard = __ds_scope.BlogPostCard;

__ds_ns.NavIcon = __ds_scope.NavIcon;

__ds_ns.StatItem = __ds_scope.StatItem;

__ds_ns.TopicCard = __ds_scope.TopicCard;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Input = __ds_scope.Input;

})();
