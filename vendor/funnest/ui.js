// src/trading-chart.tsx
import {
  browserLocale as browserLocale2,
  defaultTimeZone
} from "./core.js";

// ../../node_modules/.pnpm/preact@11.3.0/node_modules/preact/dist/preact.mjs
var n;
var t;
var r;
var i;
var f;
var u;
var o;
var e;
var l;
var c;
var a;
var s;
var h = /* @__PURE__ */ Symbol.for("pv");
var p = {};
var y = [];
var v = /^m(i|n|o|s|text|space)$/;
var w = Array.isArray;
var d = y.slice;
var _ = Object.assign;
function g(n2) {
  n2 && n2.parentNode && n2.remove();
}
function k(n2, t3, r3) {
  var i3, f4, u3, o4 = {}, e3 = arguments.length;
  for (u3 in t3) "key" == u3 ? i3 = t3[u3] : "ref" == u3 && "function" != typeof n2 ? f4 = t3[u3] : o4[u3] = t3[u3];
  return e3 > 2 && (o4.children = e3 > 3 ? d.call(arguments, 2) : r3), m(n2, o4, i3, f4, null);
}
function m(r3, i3, f4, u3, o4) {
  var e3 = { type: r3, props: i3, key: f4, ref: u3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: h, __v: o4 || ++t, __i: -1, __u: 0 };
  return !o4 && n.vnode && n.vnode(e3), e3;
}
function $(n2) {
  return n2.children;
}
function x(n2, t3) {
  this.props = n2, this.context = t3, this.__g = 0;
}
function S(n2, t3) {
  if (null != t3) {
    for (var r3; t3 < n2.__k.length; t3++) if ((r3 = n2.__k[t3]) && r3.__e) return r3.__e;
    if ("function" != typeof n2.type || n2.props.__P) return null;
  }
  return n2.__ && S(n2.__, n2.__i + 1);
}
function C(t3) {
  (8 & t3.__g || (t3.__g |= 8, i.push(t3), u++)) && f == n.debounceRendering || ((f = n.debounceRendering) || queueMicrotask)(j);
}
function j() {
  try {
    for (var t3, r3, e3, l3, c3, a4, s3, p3 = 1; i.length; ) if (n.__k && n.__k(), i.length > p3 && i.sort(o), t3 = i.shift(), p3 = i.length, t3 && 8 & t3.__g && (c3 = t3.__P) && (l3 = (r3 = t3.__v).__e, a4 = [], s3 = [], (e3 = _({ constructor: h }, r3)).__v = r3.__v + 1, n.vnode && n.vnode(e3), N(c3, e3, r3, t3.__n, c3.namespaceURI, 32 & r3.__u ? [l3] : null, a4, l3 || S(r3), 32 & r3.__u, s3), e3.__v = r3.__v, e3.__.__k[e3.__i] = e3, B(a4, e3, s3), r3.__ = r3.__e = null, e3.__e != l3)) for (; (e3 = e3.__) && e3.__c && !e3.props.__P; ) e3.__e = null, e3.__k.some(function(n2) {
      return n2 && (e3.__e = n2.__e);
    });
  } finally {
    (u = i.length) && (f || queueMicrotask)(j);
  }
}
function L(n2, t3, r3, i3, f4, u3, o4, e3, l3, c3, a4) {
  var s3, h3, v3, d3, _3, g3, k3, b = i3.__k || y;
  for (w(t3) || (t3 = [t3]), l3 = H(r3, t3, b, l3, g3 = t3.length), s3 = 0; s3 < g3; s3++) null != (v3 = r3.__k[s3]) && (h3 = ~v3.__i && b[v3.__i] || p, v3.__i = s3, k3 = N(n2, v3, h3, f4, u3, o4, e3, l3, c3, a4), d3 = v3.__e, (h3.ref != v3.ref || 8 & h3.__u) && (h3.ref && E(h3.ref, null, v3, h3), v3.ref && a4.push(v3.ref, v3.__c || d3, v3)), _3 = _3 || d3, !(4 & v3.__u) || v3.__v && l3 && l3 == h3.__e && "function" == typeof v3.type ? "function" == typeof v3.type && void 0 !== k3 ? l3 = k3 : d3 && (l3 = d3.nextSibling) : l3 = I(v3, l3, n2, !h3.__v), h3.__ && (h3.__ = h3.__e = null), v3.__u &= -21);
  return r3.__e = _3, l3;
}
function H(n2, t3, r3, i3, f4) {
  var u3, o4, e3, l3, c3, a4, s3, p3, y3, v3 = r3.length, d3 = v3, _3 = 0, g3 = 0, k3 = n2.__k = Array(f4);
  for (u3 = 0; u3 < f4; u3++) null != (o4 = t3[u3]) && "boolean" != typeof o4 && "function" != typeof o4 ? ("object" != typeof o4 || o4.constructor === String ? o4 = k3[u3] = m(null, o4) : w(o4) ? o4 = k3[u3] = m($, { children: o4 }) : o4.constructor === h && o4.__b ? o4 = k3[u3] = m(o4.type, o4.props, o4.key, o4.ref, o4.__v) : k3[u3] = o4, l3 = u3 + _3, o4.__ = n2, o4.__b = n2.__b + 1, e3 = null, ~(c3 = o4.__i = A(o4, r3, l3, d3)) && (d3--, (e3 = r3[c3]) && (e3.__u |= 2)), e3 && e3.__v ? (o4.__u |= 16, c3 == l3 - 1 ? _3-- : c3 == l3 + 1 ? _3++ : c3 != l3 && (c3 > l3 ? _3-- : _3++, g3 = 1)) : (~c3 || (f4 > v3 ? _3-- : f4 < v3 && _3++), "function" != typeof o4.type && (o4.__u |= 4))) : k3[u3] = null;
  if (g3) {
    for (a4 = [], s3 = [], u3 = 0; u3 < f4; u3++) if ((o4 = k3[u3]) && 16 & o4.__u) {
      for (_3 = 0, p3 = a4.length; _3 < p3; ) a4[y3 = _3 + p3 >> 1] < o4.__i ? _3 = y3 + 1 : p3 = y3;
      a4[_3] = o4.__i, s3[u3] = _3 + 1;
    }
    for (_3 = a4.length; u3--; ) s3[u3] && (s3[u3] == _3 ? _3-- : k3[u3].__u |= 4);
  }
  if (d3) for (u3 = 0; u3 < v3; u3++) !(e3 = r3[u3]) || 2 & e3.__u || (e3.__e == i3 && (i3 = S(e3)), F(e3, e3));
  return i3;
}
function I(n2, t3, r3, i3) {
  var f4, u3, o4, e3, l3;
  if ("function" == typeof n2.type) {
    if (n2.props.__P) return t3;
    if (f4 = n2.__k) for (u3 = 0; u3 < f4.length; u3++) (o4 = f4[u3]) && (o4.__ = n2, t3 = I(o4, t3, r3, false));
    return t3;
  }
  for (t3 && !t3.parentNode && (t3 = S(n2)) && !t3.parentNode && (t3 = null), e3 = n2.__e, l3 = t3; l3 && 8 == l3.nodeType; ) l3 = l3.nextSibling;
  for (e3 != l3 && (!i3 && r3.moveBefore && e3.parentNode ? r3.moveBefore(e3, t3) : r3.insertBefore(e3, t3 || null)), t3 = e3; (t3 = t3 && t3.nextSibling) && 8 == t3.nodeType && !t3.data.startsWith("$s"); ) ;
  return t3;
}
function A(n2, t3, r3, i3) {
  var f4, u3 = n2.key, o4 = n2.type, e3 = t3[r3], l3 = e3 && !(2 & e3.__u);
  if (null === e3 && null == u3 || l3 && u3 == e3.key && o4 == e3.type) return r3;
  if (i3 > (l3 ? 1 : 0)) {
    for (f4 = r3 - 1; f4 >= 0; f4--) if ((e3 = t3[f4]) && !(2 & e3.__u) && u3 == e3.key && o4 == e3.type) return f4;
    for (f4 = r3 + 1; f4 < t3.length; f4++) if ((e3 = t3[f4]) && !(2 & e3.__u) && u3 == e3.key && o4 == e3.type) return f4;
  }
  return -1;
}
function O(n2, t3, r3) {
  null == r3 && (r3 = ""), "-" == t3[0] ? n2.setProperty(t3, r3) : n2[t3] = r3;
}
function P(n2, t3, r3, i3, f4) {
  var u3, o4;
  if ("style" == t3) if ("string" == typeof r3) n2.style.cssText = r3;
  else {
    if ("string" == typeof i3 && (n2.style.cssText = i3 = ""), i3) for (t3 in i3) r3 && t3 in r3 || O(n2.style, t3);
    if (r3) for (t3 in r3) i3 && r3[t3] === i3[t3] || O(n2.style, t3, r3[t3]);
  }
  else if ("o" == t3[0] && "n" == t3[1]) "function" != typeof r3 && (r3 = null), (n2.__e || (n2.__e = {}))[t3] = r3, r3 && "function" == typeof i3 || (o4 = a[t3] || (a[t3] = T(t3)), (n2.__a || (n2.__a = {}))[t3] = c, u3 = t3 != (t3 = t3.replace(l, "$1")), (t3 = t3.slice(2))[0] < "a" && (t3 = t3.toLowerCase()), r3 ? n2.addEventListener(t3, o4, u3) : n2.removeEventListener(t3, o4, u3));
  else {
    if ("http://www.w3.org/2000/svg" == f4) t3 = t3.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if ("width" != t3 && "height" != t3 && "href" != t3 && "list" != t3 && "form" != t3 && "tabIndex" != t3 && "download" != t3 && "rowSpan" != t3 && "colSpan" != t3 && "role" != t3 && "popover" != t3 && t3 in n2) try {
      return void (n2[t3] = null == r3 ? "" : r3);
    } catch (n3) {
    }
    if ("function" == typeof r3) return;
    null == r3 || false === r3 && "-" != t3[4] ? n2.removeAttribute(t3) : n2.setAttribute(t3, "popover" == t3 && 1 == r3 ? "" : r3);
  }
}
function T(t3) {
  return function(r3) {
    var i3 = this.__e;
    if (i3) {
      if (i3 = i3[t3], null == r3[e]) r3[e] = c++;
      else if (r3[e] < this.__a[t3]) return;
      return i3(n.event ? n.event(r3) : r3);
    }
  };
}
function N(t3, r3, i3, f4, u3, o4, e3, l3, c3, a4) {
  var s3, p3, v3, w2, d3, k3, b, m3, M, C3, j2, H2, I2, q, A3, O3, P3, T2, N2 = r3.type;
  if (r3.constructor !== h) return null;
  128 & i3.__u && (c3 = 32 & i3.__u, s3 = i3.__c.__z) && (r3.__u |= c3, p3 = o4 = [], 8 == s3.nodeType ? l3 = V(s3, o4) : o4.push(s3), l3 = o4[0] || l3), (s3 = n.__b) && s3(r3);
  n: if ("function" == typeof N2) {
    v3 = e3.length;
    try {
      if (m3 = r3.props, M = (s3 = N2.prototype) && s3.render, C3 = (s3 = N2.contextType) && f4[s3.__c], j2 = s3 ? C3 ? C3.props.value : s3.__ : f4, (w2 = i3.__c) ? (r3.__c = w2, 2 & w2.__g && (w2.__g |= 1)) : (M ? r3.__c = w2 = new N2(m3, j2) : (r3.__c = w2 = new x(m3, j2), w2.constructor = N2, w2.render = G), C3 && C3.sub(w2), w2.state || (w2.state = {}), w2.__n = f4, w2.__g |= 8, w2.__h = [], w2.__k = []), M && (w2.__s || (w2.__s = w2.state), N2.getDerivedStateFromProps && (w2.__s == w2.state && (w2.__s = _({}, w2.__s)), _(w2.__s, N2.getDerivedStateFromProps(m3, w2.__s)))), d3 = w2.props, k3 = w2.state, w2.__v = r3, i3.__c) {
        if (m3 !== d3 && M && !N2.getDerivedStateFromProps && w2.componentWillReceiveProps && w2.componentWillReceiveProps(m3, j2), r3.__v == i3.__v && !(8 & w2.__g) || !(4 & w2.__g) && w2.shouldComponentUpdate && false === w2.shouldComponentUpdate(m3, w2.__s, j2)) {
          r3.__v != i3.__v && (w2.props = m3, w2.state = w2.__s, w2.__g &= -9), r3.__e = i3.__e, r3.__k = i3.__k, r3.__k.some(function(n2) {
            n2 && (n2.__ = r3);
          }), y.push.apply(w2.__h, w2.__k), w2.__k = [], w2.__h.length && e3.push(w2), l3 = S(i3);
          break n;
        }
        w2.componentWillUpdate && w2.componentWillUpdate(m3, w2.__s, j2), M && w2.componentDidUpdate && w2.__h.push(function() {
          w2.componentDidUpdate(d3, k3, b);
        });
      } else M && !N2.getDerivedStateFromProps && w2.componentWillMount && w2.componentWillMount(), M && w2.componentDidMount && w2.__h.push(w2.componentDidMount);
      w2.context = j2, w2.props = m3, w2.__P = t3, w2.__g &= -5, H2 = n.__r, I2 = M ? 1 : 25;
      do {
        w2.__g &= -9, H2 && H2(r3), s3 = w2.render(w2.props, w2.state = w2.__s, w2.context);
      } while (8 & w2.__g && --I2);
      M && (y.push.apply(w2.__h, w2.__k), w2.__k = []), w2.state = w2.__s, w2.getChildContext && (f4 = _({}, f4, w2.getChildContext())), M && i3.__c && w2.getSnapshotBeforeUpdate && (b = w2.getSnapshotBeforeUpdate(d3, k3)), q = s3 && s3.type === $ && null == s3.key ? s3.props.children : s3, m3.__P && (s3 = l3, u3 = (t3 = m3.__P).namespaceURI, c3 = o4 = null, i3.props && i3.props.__P != t3 && (i3.__k.some(function(n2) {
        n2 && F(n2, n2);
      }), i3.__k = null), l3 = i3.__k && S(i3, 0)), l3 = L(t3, q, r3, i3, f4, u3, o4, e3, l3, c3, a4), m3.__P && (r3.__e = null, l3 = s3), r3.__u &= -161, p3 && p3.some(g), w2.__h.length && e3.push(w2), 1 & w2.__g && (w2.__g &= -4);
    } catch (t4) {
      if (e3.length = v3, r3.__v = null, c3 || o4) if (t4 && t4.then) {
        if (r3.__u |= 128 | c3, o4) {
          for (~(P3 = o4.indexOf(l3 || void 0)) || (P3 = o4.length); (T2 = o4[P3 - 1]) && 8 == T2.nodeType; ) P3--;
          for (; P3 < o4.length; P3++) if (T2 = o4[P3]) if (o4[P3] = null, A3) {
            if (T2 == O3) break;
          } else {
            if (8 != T2.nodeType) break;
            T2.data.startsWith("$s") && (O3 = V(A3 = T2));
          }
        }
        if (!A3) {
          for (; l3 && 8 == l3.nodeType && l3.nextSibling; ) l3 = l3.nextSibling;
          A3 = l3;
        }
        (s3 = V(A3 = r3.__c.__z || (r3.__c.__z = A3))) ? (r3.__e = A3, l3 = s3) : r3.__e = l3, l3 = l3 && l3.nextSibling;
      } else o4 && o4.some(g);
      else r3.__e = i3.__e;
      r3.__k || (r3.__k = i3.__k || []), r3.__k.some(function(n2) {
        n2 && (n2.__ = r3);
      }), t4 && t4.then || z(r3), (s3 = i3.__c) && s3.__v != r3 && ((r3.__c = s3).__v = r3), n.__e(t4, r3, i3);
    }
  } else l3 = r3.__e = D(i3.__e, r3, i3, f4, u3, o4, e3, c3, a4, t3);
  return (s3 = n.diffed) && s3(r3), l3;
}
function V(n2, t3) {
  if (n2 && 8 == n2.nodeType && n2.data.startsWith("$s")) for (var r3 = 1; n2 = n2.nextSibling; ) {
    if (8 == n2.nodeType) {
      if (n2.data.startsWith("$s")) r3++;
      else if (n2.data.startsWith("/$s") && !--r3) return n2;
    }
    t3 && t3.push(n2);
  }
}
function z(n2) {
  n2 && (n2.__c && (n2.__c.__g |= 4), n2.__k && n2.__k.some(z));
}
function B(t3, r3, i3) {
  for (var f4 = 0; f4 < i3.length; ) E(i3[f4++], i3[f4++], i3[f4++]);
  n.__c && n.__c(r3, t3), t3.some(function(r4) {
    try {
      t3 = r4.__h, r4.__h = [], t3.some(function(n2) {
        n2.call(r4);
      });
    } catch (t4) {
      n.__e(t4, r4.__v);
    }
  });
}
function D(t3, r3, i3, f4, u3, o4, e3, l3, c3, a4) {
  var s3, h3, y3, w2, _3, k3, b, m3, M = i3.props || p, $2 = r3.props, x3 = r3.type;
  if ("svg" == x3 ? u3 = "http://www.w3.org/2000/svg" : "math" == x3 ? u3 = "http://www.w3.org/1998/Math/MathML" : u3 || (u3 = "http://www.w3.org/1999/xhtml"), o4) {
    for (s3 = 0; s3 < o4.length; s3++) if ((_3 = o4[s3]) && (x3 ? _3.localName == x3 : 3 == _3.nodeType)) {
      t3 = _3, o4[s3] = null;
      break;
    }
  }
  if (!t3) {
    if (m3 = a4.ownerDocument || document, !x3) return m3.createTextNode($2);
    t3 = m3.createElementNS(u3, x3, $2.is ? $2 : a4), l3 && (n.__m && n.__m(r3, o4), l3 = false), o4 = null;
  }
  if (x3) {
    if (a4 = "template" == x3 && t3.content || t3, o4 = "textarea" == x3 && null != $2.defaultValue ? null : o4 && d.call(a4.childNodes), !l3 && o4) for (M = {}, s3 = 0; s3 < t3.attributes.length; s3++) M[(_3 = t3.attributes[s3]).name] = _3.value;
    for (s3 in M) _3 = M[s3], "dangerouslySetInnerHTML" == s3 ? y3 = _3 : "children" == s3 || s3 in $2 || "value" == s3 && "defaultValue" in $2 || "checked" == s3 && "defaultChecked" in $2 || P(t3, s3, null, _3, u3);
    for (s3 in $2) _3 = $2[s3], "children" == s3 ? w2 = _3 : "dangerouslySetInnerHTML" == s3 ? h3 = _3 : "value" == s3 ? k3 = _3 : "checked" == s3 ? b = _3 : l3 && "function" != typeof _3 || M[s3] === _3 || P(t3, s3, _3, M[s3], u3);
    h3 ? (l3 || y3 && (h3.__html == y3.__html || h3.__html == t3.innerHTML) || (t3.innerHTML = h3.__html), r3.__k = []) : (y3 && (t3.textContent = ""), ("foreignObject" == x3 || "http://www.w3.org/1998/Math/MathML" == u3 && v.test(x3)) && (u3 = "http://www.w3.org/1999/xhtml"), L(a4, w2, r3, i3, f4, u3, o4, e3, o4 ? o4[0] : i3.__k && S(i3, 0), l3, c3), o4 && o4.some(g)), l3 && "textarea" != x3 || (s3 = "value", "progress" == x3 && null == k3 ? t3.removeAttribute(s3) : null == k3 || k3 === t3[s3] && ("progress" != x3 || k3) || P(t3, s3, k3, M[s3], u3), s3 = "checked", null != b && b != t3[s3] && P(t3, s3, b, M[s3], u3));
  } else M === $2 || l3 && t3.data == $2 || (t3.data = $2);
  return t3;
}
function E(t3, r3, i3, f4) {
  try {
    "function" == typeof t3 ? r3 ? r3.__x = t3(r3) || 1 : f4 && (f4 = f4.__c || f4.__e) && (r3 = f4.__x) && (f4.__x = null, "function" == typeof r3 ? r3() : t3(null)) : t3.current = r3;
  } catch (t4) {
    n.__e(t4, i3);
  }
}
function F(t3, r3, i3) {
  var f4, u3, o4, e3;
  if (n.unmount && n.unmount(t3), !(f4 = t3.ref) || f4.current && f4.current != t3.__e || E(f4, null, r3, t3), f4 = t3.__c) {
    if (f4.componentWillUnmount) try {
      f4.componentWillUnmount();
    } catch (t4) {
      n.__e(t4, r3);
    }
    f4.__P = f4.__n = null;
  }
  if (f4 = t3.__k) for (e3 = 0; e3 < f4.length; e3++) f4[e3] && F(f4[e3], r3, "function" != typeof t3.type || i3 && !t3.props.__P);
  i3 || ((f4 = t3.__c) && (f4 = f4.__z) && (u3 = V(f4, o4 = [])) && (f4 == t3.__e && o4.some(g), g(u3), g(f4)), g(t3.__e)), t3.__e = t3.__c = t3.__ = null;
}
function G(n2, t3, r3) {
  return this.constructor(n2, r3);
}
function J(t3, r3) {
  var i3, f4, u3, o4;
  n.__ && n.__(t3, r3), 9 == r3.nodeType && (r3 = r3.documentElement), f4 = (i3 = t3 && 32 & t3.__u) ? null : r3.__k, r3.__k = m($, { children: [t3] }), u3 = [], o4 = [], N(r3, r3.__k, f4 || p, p, r3.namespaceURI, f4 ? null : r3.firstChild ? d.call(r3.childNodes) : null, u3, f4 ? f4.__e : r3.firstChild, i3, o4), B(u3, r3.__k, o4), r3.__k.props.children = null;
}
function R(n2) {
  return n2.children;
}
function U(n2, t3) {
  return m(R, { __P: t3, children: n2 });
}
n = { __e: function(n2, t3, r3, i3) {
  for (var f4, o4, e3; t3 = t3.__; ) if ((f4 = t3.__c) && (t3 = f4.__v) && !(1 & f4.__g)) {
    f4.__g |= 4;
    try {
      if ((e3 = (o4 = f4.constructor) && o4.getDerivedStateFromError) && f4.setState(o4.getDerivedStateFromError(n2)), f4.componentDidCatch && (f4.componentDidCatch(n2, i3 || {}), e3 = 1), e3 && 8 & f4.__g) return void (f4.__g |= 2);
    } catch (t4) {
      n2 = t4;
    }
  }
  throw u = 0, n2;
} }, t = 0, r = function(n2) {
  return null != n2 && n2.constructor === h;
}, x.prototype.setState = function(n2, t3) {
  var r3 = this.__s;
  r3 && r3 != this.state || (r3 = this.__s = _({}, this.state)), "function" == typeof n2 && (n2 = n2(_({}, r3), this.props)), n2 && (_(r3, n2), this.__v && (t3 && this.__k.push(t3), C(this)));
}, x.prototype.forceUpdate = function(n2) {
  this.__v && (this.__g |= 4, n2 && this.__h.push(n2), C(this));
}, x.prototype.render = $, i = [], u = 0, o = function(n2, t3) {
  return n2.__v.__b - t3.__v.__b;
}, e = /* @__PURE__ */ Symbol(), l = /(PointerCapture)$|Capture$/i, c = 0, a = {}, s = 0;

// src/components/drawing-toolbar.tsx
import { drawingLevels, drawingOption, localize, timeZoneOffset } from "./core.js";

// ../../node_modules/.pnpm/preact@11.3.0/node_modules/preact/hooks/dist/hooks.mjs
var t2;
var r2;
var u2;
var o2 = Object.is;
var i2 = 0;
var f2 = [];
var c2 = [];
var e2 = n;
var a2 = e2.__r;
var v2 = e2.diffed;
var l2 = e2.__c;
var h2 = e2.unmount;
function m2(n2) {
  var u3 = t2++;
  e2.__h && e2.__h(r2, u3, i2 || n2), i2 = 0;
  var o4 = r2.__H || (r2.__H = { __: [], __h: [] });
  return o4.__[u3] || (o4.__[u3] = {});
}
function s2(n2) {
  return i2 = 1, p2(D2, n2);
}
function p2(n2, t3, u3) {
  var i3, f4 = m2(2);
  return f4.t = n2, f4.__c || (f4.__ = [u3 ? u3(t3) : D2(void 0, t3), function(n3) {
    var t4 = (f4.__N || f4.__)[0], r3 = f4.t(t4, n3);
    o2(t4, r3) || (f4.__N = [r3, f4.__[1]], f4.__c.setState({}));
  }], f4.__c = r2, r2.__f || (r2.__f = true, r2.shouldComponentUpdate = (i3 = r2.shouldComponentUpdate, function(n3, t4, r3) {
    var u4 = this.__H;
    if (!u4) return true;
    var f5 = false, c3 = this.props != n3;
    if (u4.__.some(function(n4) {
      n4.__N && (f5 = true, o2(n4.__[0], n4.__N[0]) || (c3 = true));
    }), i3) {
      var e3 = i3.call(this, n3, t4, r3);
      return f5 ? e3 || c3 : e3;
    }
    return !f5 || c3;
  }))), f4.__;
}
function y2(n2, t3) {
  var u3 = m2(3);
  !e2.__s && C2(u3.__H, t3) && (u3.__P = true, u3.__ = n2, u3.u = t3, r2.__H.__h.push(u3));
}
function d2(n2, t3) {
  var u3 = m2(4);
  !e2.__s && C2(u3.__H, t3) && (u3.__P = false, u3.__ = n2, u3.u = t3, r2.__h.push(u3));
}
function _2(n2) {
  return i2 = 5, A2(function() {
    return { current: n2 };
  }, []);
}
function A2(n2, t3) {
  var r3 = m2(7);
  return C2(r3.__H, t3) && (r3.__ = n2(), r3.__H = t3), r3.__;
}
function x2(n2) {
  for (var t3, r3 = [], u3 = function() {
    try {
      z2(t3);
    } catch (u4) {
      n2 ? e2.__e(u4, { __: (t3 = t3.__P) && t3.__v }) : (t3.__c = function() {
        throw u4;
      }, r3.push(t3));
    }
  }; t3 = c2.shift(); ) u3();
  c2 = r3;
}
function O2() {
  var n2;
  do {
    for (x2(1); n2 = f2.shift(); ) {
      var t3 = n2.__H;
      if (n2.__P && t3) try {
        t3.__h.some(z2), t3.__h.some(B2), t3.__h = [];
      } catch (r3) {
        t3.__h = [], e2.__e(r3, n2.__v);
      }
    }
  } while (c2.length);
}
e2.__k = x2, e2.__r = function(n2) {
  a2 && a2(n2);
  var u3 = n2.__c, o4 = u3.__H;
  o4 && (r2 == u3 ? u3.__h = [] : (o4.__h.some(z2), o4.__h.some(B2)), o4.__h = [], o4.__.some(function(n3) {
    n3.__N && (n3.__ = n3.__N), n3.u = n3.__N = void 0;
  })), r2 = u3, t2 = 0;
}, e2.diffed = function(n2) {
  v2 && v2(n2);
  var t3 = n2.__c;
  t3 && t3.__H && (t3.__H.__h.length && k2(f2.push(t3)), t3.__H.__.some(function(n3) {
    n3.u && (n3.__H = n3.u);
  })), r2 = null;
}, e2.__c = function(n2, t3) {
  t3.some(function(n3) {
    try {
      n3.__h.some(z2), n3.__h = n3.__h.filter(function(n4) {
        return !n4.__ || B2(n4);
      });
    } catch (t4) {
      n3.__h = [function() {
        throw t4;
      }];
    }
  }), l2 && l2(n2, t3);
}, e2.unmount = function(n2) {
  h2 && h2(n2);
  var t3, r3, u3 = n2.__c;
  u3 && u3.__H && (u3.__H.__.some(function(u4) {
    try {
      if (u4.__P && u4.__c) {
        if (void 0 === r3) {
          for (r3 = n2.__; r3 && (!r3.__c || !r3.__c.__P); ) r3 = r3.__;
          r3 = r3 && r3.__c;
        }
        u4.__P = r3, k2(c2.push(u4));
      } else z2(u4);
    } catch (n3) {
      t3 = n3;
    }
  }), u3.__H = void 0, t3 && e2.__e(t3, u3.__v));
};
var P2 = "function" == typeof requestAnimationFrame;
function g2(n2) {
  var t3 = function() {
    clearTimeout(r3), P2 && cancelAnimationFrame(u3), setTimeout(n2);
  }, r3 = setTimeout(t3, 35), u3 = P2 && requestAnimationFrame(t3);
}
function k2(n2) {
  1 != n2 && u2 == e2.requestAnimationFrame || ((u2 = e2.requestAnimationFrame) || g2)(O2);
}
function z2(n2) {
  var t3 = n2.__c;
  "function" == typeof t3 && (n2.__c = void 0, t3());
}
function B2(n2) {
  n2.__c = n2.__();
}
function C2(n2, t3) {
  return !n2 || n2.length != t3.length || t3.some(function(t4, r3) {
    return !o2(t4, n2[r3]);
  });
}
function D2(n2, t3) {
  return "function" == typeof t3 ? t3(n2) : t3;
}

// src/i18n.ts
import { resolutionLabel } from "./core.js";
var STRINGS = {
  ko: {
    searchSymbol: "\uC885\uBAA9 \uAC80\uC0C9",
    searchPlaceholder: "\uC885\uBAA9\uBA85 \uB610\uB294 \uCF54\uB4DC \uAC80\uC0C9",
    noResults: "\uAC80\uC0C9 \uACB0\uACFC\uAC00 \uC5C6\uC5B4\uC694",
    close: "\uB2EB\uAE30",
    zoomIn: "\uD655\uB300",
    zoomOut: "\uCD95\uC18C",
    scrollBack: "\uC774\uC804 \uAD6C\uAC04",
    scrollForward: "\uB2E4\uC74C \uAD6C\uAC04",
    resetView: "\uCD08\uAE30\uD654",
    toRealtime: "\uCD5C\uC2E0\uC73C\uB85C \uC774\uB3D9",
    screenshot: "\uC2A4\uD06C\uB9B0\uC0F7 \uC800\uC7A5",
    fullscreen: "\uC804\uCCB4\uD654\uBA74",
    exitFullscreen: "\uC804\uCCB4\uD654\uBA74 \uC885\uB8CC",
    open: "\uC2DC",
    high: "\uACE0",
    low: "\uC800",
    close_: "\uC885",
    volume: "\uAC70\uB798\uB7C9",
    chartType: "\uCC28\uD2B8 \uC885\uB958",
    candles: "\uCE94\uB4E4",
    hollowCandles: "\uC18D \uBE48 \uCE94\uB4E4",
    heikinAshi: "\uD558\uC774\uD0A8\uC544\uC2DC",
    ohlcBars: "OHLC \uBC14",
    line: "\uB77C\uC778",
    stepLine: "\uACC4\uB2E8\uC120",
    baseline: "\uBCA0\uC774\uC2A4\uB77C\uC778",
    area: "\uC601\uC5ED",
    volumeCandles: "\uAC70\uB798\uB7C9 \uCE94\uB4E4",
    footprint: "\uBCFC\uB968 \uD48B\uD504\uB9B0\uD2B8",
    renko: "\uB80C\uCF54",
    kagi: "\uCE74\uAE30",
    lineBreak: "\uB77C\uC778 \uBE0C\uB808\uC774\uD06C",
    pointFigure: "P&F",
    drawingTools: "\uADF8\uB9AC\uAE30 \uB3C4\uAD6C",
    cursor: "\uCEE4\uC11C",
    trendline: "\uCD94\uC138\uC120",
    horizontal: "\uC218\uD3C9\uC120",
    fibonacci: "\uD53C\uBCF4\uB098\uCE58 \uB418\uB3CC\uB9BC",
    removeAll: "\uADF8\uB9AC\uAE30 \uBAA8\uB450 \uC0AD\uC81C",
    keepDrawing: "\uC5F0\uC18D \uADF8\uB9AC\uAE30 (\uB3C4\uAD6C \uC720\uC9C0)",
    cursorModes: "\uCEE4\uC11C \uC885\uB958",
    cursorCross: "\uC2ED\uC790",
    cursorDot: "\uC810",
    cursorArrow: "\uD654\uC0B4\uD45C",
    cursorDemo: "\uB370\uBAA8 \uCEE4\uC11C",
    cursorEraser: "\uC9C0\uC6B0\uAC1C",
    lockAll: "\uADF8\uB9BC \uBAA8\uB450 \uC7A0\uADF8\uAE30",
    unlockAll: "\uADF8\uB9BC \uBAA8\uB450 \uC7A0\uAE08 \uD480\uAE30",
    hideAll: "\uADF8\uB9BC \uBAA8\uB450 \uC228\uAE30\uAE30",
    showAll: "\uADF8\uB9BC \uBAA8\uB450 \uBCF4\uC774\uAE30",
    favoriteTool: "\uC990\uACA8\uCC3E\uAE30\uC5D0 \uCD94\uAC00",
    unfavoriteTool: "\uC990\uACA8\uCC3E\uAE30\uC5D0\uC11C \uBE7C\uAE30",
    favoritesEmpty: "\uB3C4\uAD6C \uBAA9\uB85D\uC5D0\uC11C \u2606\uB97C \uB204\uB974\uBA74 \uC5EC\uAE30\uC5D0 \uBAA8\uC5EC\uC694.",
    favoritesBarShow: "\uC990\uACA8\uCC3E\uAE30 \uB9C9\uB300 \uB744\uC6B0\uAE30",
    favoritesBarHide: "\uC990\uACA8\uCC3E\uAE30 \uB9C9\uB300 \uB2EB\uAE30",
    fontSize: "\uAE00\uC790 \uD06C\uAE30",
    collapseDrawbar: "\uADF8\uB9AC\uAE30 \uB3C4\uAD6C \uC811\uAE30",
    chartSettings: "\uCC28\uD2B8 \uC124\uC815",
    settingsTheme: "\uD14C\uB9C8",
    settingsCandles: "\uCE94\uB4E4",
    settingsUpDown: "\uC0C1\uC2B9 \xB7 \uD558\uB77D",
    settingsDisplay: "\uD45C\uC2DC",
    settingsSymbol: "\uC774 \uC885\uBAA9",
    settingsGrid: "\uACA9\uC790",
    settingUpColor: "\uC0C1\uC2B9 \uC0C9",
    settingDownColor: "\uD558\uB77D \uC0C9",
    followTheme: "\uD14C\uB9C8 \uC0C9 \uC0AC\uC6A9",
    settingHighLow: "\uCD5C\uACE0\xB7\uCD5C\uC800 \uD45C\uC2DC",
    settingLastPrice: "\uD604\uC7AC\uAC00 \uC120",
    settingVolume: "\uAC70\uB798\uB7C9",
    settingOhlcValues: "\uC2DC\xB7\uACE0\xB7\uC800\xB7\uC885 \uAC12",
    hintOhlcValues: "\uCC28\uD2B8 \uC67C\uCABD \uC704, \uC885\uBAA9 \uC774\uB984 \uC544\uB798\uC5D0 \uB098\uC624\uB294 \uBD09\uC758 \uC2DC\uAC00\xB7\uACE0\uAC00\xB7\uC800\uAC00\xB7\uC885\uAC00\uC640 \uAC70\uB798\uB7C9\uC774\uC5D0\uC694.",
    ohlcAuto: "\uC790\uB3D9 (\uAE30\uAE30\uC5D0 \uB9DE\uAC8C)",
    ohlcAlways: "\uD56D\uC0C1 \uBCF4\uAE30",
    ohlcCrosshair: "\uC2ED\uC790\uC120\uC744 \uB308 \uB54C\uB9CC",
    ohlcOff: "\uC228\uAE30\uAE30",
    settingNavButtons: "\uD655\uB300\xB7\uC774\uB3D9 \uBC84\uD2BC",
    settingCountdown: "\uBD09 \uB9C8\uAC10\uAE4C\uC9C0 \uB0A8\uC740 \uC2DC\uAC04",
    settingExtendedPrice: "\uC7A5\uC678 \uAC00\uACA9\uC120 (\uD504\uB9AC\xB7\uC560\uD504\uD130\uB9C8\uCF13)",
    settingsScale: "\uAC00\uACA9 \uCD95",
    scaleNormal: "\uC77C\uBC18",
    scaleLog: "\uB85C\uADF8",
    scalePercent: "%",
    scalePercentLong: "\uD37C\uC13C\uD2B8",
    scaleIndexed: "100 \uAE30\uC900",
    scaleIndexedShort: "100",
    settingsChart: "\uCC28\uD2B8",
    settingBackground: "\uBC30\uACBD",
    bgSolid: "\uB2E8\uC0C9",
    bgGradient: "\uADF8\uB77C\uB370\uC774\uC158",
    bgGradientBottom: "\uBC30\uACBD \uC544\uB798\uCABD",
    settingGridColor: "\uACA9\uC790",
    settingPaneBorder: "\uCC3D \uAD6C\uBD84\uC120",
    settingCrosshair: "\uD06C\uB85C\uC2A4\uD5E4\uC5B4",
    settingAxisText: "\uCD95 \uD14D\uC2A4\uD2B8",
    settingAxisBg: "\uCD95 \uBC30\uACBD",
    settingUpBody: "\uC0C1\uC2B9 \uCE94\uB4E4",
    settingDownBody: "\uD558\uB77D \uCE94\uB4E4",
    hintUpDownColor: "\uC8FC\uBB38 \xB7 \uD3EC\uC9C0\uC158 \xB7 \uD604\uC7AC\uAC00 \uD45C\uC2DC\uC5D0 \uC4F0\uB294 \uC0C9\uC774\uC5D0\uC694. \uCE94\uB4E4 \uC0C9\uC744 \uB530\uB85C \uC815\uD558\uC9C0 \uC54A\uC73C\uBA74 \uCE94\uB4E4\uB3C4 \uC774 \uC0C9\uC774\uC5D0\uC694.",
    hintCandleColor: "\uCE94\uB4E4\uC5D0\uB9CC \uC4F0\uB294 \uC0C9\uC774\uC5D0\uC694. \uC8FC\uBB38 \xB7 \uD3EC\uC9C0\uC158 \xB7 \uD604\uC7AC\uAC00 \uD45C\uC2DC\uB294 \uC0C1\uC2B9 \xB7 \uD558\uB77D \uC0C9\uC744 \uADF8\uB300\uB85C \uC368\uC694.",
    settingUpBorder: "\uC0C1\uC2B9 \uD14C\uB450\uB9AC",
    settingDownBorder: "\uD558\uB77D \uD14C\uB450\uB9AC",
    settingUpWick: "\uC0C1\uC2B9 \uAF2C\uB9AC",
    settingDownWick: "\uD558\uB77D \uAF2C\uB9AC",
    settingVolumeUp: "\uC0C1\uC2B9 \uAC70\uB798\uB7C9",
    settingVolumeDown: "\uD558\uB77D \uAC70\uB798\uB7C9",
    settingVolumeOpacity: "\uC9C4\uD558\uAE30",
    settingsTabLook: "\uBAA8\uC2B5",
    settingsTabMotion: "\uC560\uB2C8\uBA54\uC774\uC158",
    settingsWatermark: "\uC6CC\uD130\uB9C8\uD06C",
    settingsPreview: "\uBBF8\uB9AC\uBCF4\uAE30",
    settingsPreviewHint: "\uBC14\uAFBC \uC124\uC815\uC774 \uBC14\uB85C \uBCF4\uC5EC\uC694. \uB04C\uAC70\uB098 \uD720\uB85C \uC6C0\uC9C1\uC5EC \uBCFC \uC218 \uC788\uC5B4\uC694.",
    settingZoomAnimation: "\uD655\uB300\xB7\uCD95\uC18C \uC560\uB2C8\uBA54\uC774\uC158",
    settingScrollInertia: "\uC774\uB3D9 \uAD00\uC131",
    settingTouchCrosshairSnap: "\uD130\uCE58\uD560 \uB54C \uC2ED\uC790\uC120\uC744 \uC885\uAC00\uC5D0 \uBD99\uC774\uAE30",
    settingAxisAnimation: "\uAC00\uACA9 \uCD95 \uC560\uB2C8\uBA54\uC774\uC158",
    settingPriceAnimation: "\uAC00\uACA9 \uBCC0\uB3D9 \uC560\uB2C8\uBA54\uC774\uC158",
    settingDrawOnLoad: "\uB85C\uB4DC \uC2DC \uADF8\uB9AC\uAE30 \uD6A8\uACFC",
    settingSymbolWatermark: "\uC885\uBAA9 \uC6CC\uD130\uB9C8\uD06C",
    settingReplayWatermark: "\uB9AC\uD50C\uB808\uC774 \uC6CC\uD130\uB9C8\uD06C",
    hintZoomAnimation: "\uD720\uB85C \uD655\uB300\xB7\uCD95\uC18C\uD560 \uB54C \uD55C \uBC88\uC5D0 \uAC74\uB108\uB6F0\uC9C0 \uC54A\uACE0 \uBD80\uB4DC\uB7FD\uAC8C \uB530\uB77C\uAC00\uC694.",
    hintScrollInertia: "\uB9C8\uC6B0\uC2A4\uB85C \uB04C\uB2E4\uAC00 \uB193\uC73C\uBA74 \uCC28\uD2B8\uAC00 \uC870\uAE08 \uB354 \uBBF8\uB044\uB7EC\uC838\uC694. \uB044\uBA74 \uB193\uC740 \uC790\uB9AC\uC5D0\uC11C \uBC14\uB85C \uBA48\uCDB0\uC694.",
    hintTouchCrosshairSnap: "\uD3F0\uC5D0\uC11C \uCC28\uD2B8\uB97C \uAE38\uAC8C \uB204\uB974\uBA74 \uC2ED\uC790\uC120 \uAC00\uB85C\uC904\uC774 \uADF8 \uBD09\uC758 \uC885\uAC00\uC5D0 \uBD99\uC5B4 \uC190\uAC00\uB77D\uC5D0 \uAC12\uC774 \uAC00\uB824\uC9C0\uC9C0 \uC54A\uC544\uC694. \uB044\uBA74 \uC190\uAC00\uB77D \uB192\uC774\uB97C \uB530\uB77C\uAC00\uC694.",
    hintAxisAnimation: "\uBCF4\uC774\uB294 \uCE94\uB4E4\uC5D0 \uB9DE\uCDB0 \uAC00\uACA9 \uCD95 \uBC94\uC704\uAC00 \uBC14\uB014 \uB54C \uAC74\uB108\uB6F0\uC9C0 \uC54A\uACE0 \uBD80\uB4DC\uB7FD\uAC8C \uC6C0\uC9C1\uC5EC\uC694.",
    hintPriceAnimation: "\uC0C8 \uAC00\uACA9\uC774 \uB4E4\uC5B4\uC624\uBA74 \uB9C8\uC9C0\uB9C9 \uCE94\uB4E4\uACFC \uD604\uC7AC\uAC00 \uC120\uC774 \uC0C8 \uAC00\uACA9\uAE4C\uC9C0 \uBBF8\uB044\uB7EC\uC9C0\uB4EF \uC6C0\uC9C1\uC5EC\uC694.",
    hintDrawOnLoad: "\uC885\uBAA9\uC774\uB098 \uC8FC\uAE30\uB97C \uBC14\uAFD4 \uCC28\uD2B8\uB97C \uBD88\uB7EC\uC62C \uB54C \uCE94\uB4E4\uC774 \uC67C\uCABD\uBD80\uD130 \uCC28\uB840\uB85C \uADF8\uB824\uC838\uC694.",
    hintSymbolWatermark: "\uAC00\uACA9 \uC601\uC5ED \uAC00\uC6B4\uB370\uC5D0 \uC885\uBAA9 \uC774\uB984\uACFC \uC8FC\uAE30\uB97C \uD750\uB9AC\uAC8C \uBCF4\uC5EC\uC918\uC694.",
    settingsSplitLayout: "\uB808\uC774\uC544\uC6C3",
    settingsScope: "\uC801\uC6A9 \uBC94\uC704",
    scopeOne: "\uC774 \uCC28\uD2B8\uB9CC",
    scopeAll: "\uBAA8\uB4E0 \uCC28\uD2B8",
    hintScopeOne: "\uBC14\uAFBC \uC124\uC815\uC774 \uC120\uD0DD\uB41C \uCC28\uD2B8 \uD558\uB098\uC5D0\uB9CC \uC801\uC6A9\uB3FC\uC694.",
    hintScopeAll: "\uBC14\uAFBC \uC124\uC815\uC774 \uD654\uBA74\uC758 \uBAA8\uB4E0 \uCC28\uD2B8\uC5D0 \uC801\uC6A9\uB3FC\uC694.",
    settingsAxis: "\uB208\uAE08",
    settingsPriceMarks: "\uAC00\uACA9 \uD45C\uC2DC",
    settingsShown: "\uBCF4\uC774\uB294 \uAC83",
    settingsControl: "\uC870\uC791",
    settingsSplit: "\uAC19\uC774 \uBC14\uAFB8\uAE30",
    splitSyncCrosshair: "\uC2ED\uC790\uC120 \uAC19\uC774 \uBCF4\uAE30",
    hintSplitSyncCrosshair: "\uD55C \uCC28\uD2B8\uC5D0 \uB9C8\uC6B0\uC2A4\uB97C \uC62C\uB9AC\uBA74 \uB098\uBA38\uC9C0 \uCC28\uD2B8\uC5D0\uB3C4 \uAC19\uC740 \uC2DC\uAC01\uC5D0 \uC138\uB85C\uC120\uC774 \uBCF4\uC5EC\uC694.",
    splitSyncSymbol: "\uC885\uBAA9 \uAC19\uC774 \uBC14\uAFB8\uAE30",
    hintSplitSyncSymbol: "\uD55C \uCC28\uD2B8\uC758 \uC885\uBAA9\uC744 \uBC14\uAFB8\uBA74 \uB098\uBA38\uC9C0 \uCC28\uD2B8\uB3C4 \uADF8 \uC885\uBAA9\uC73C\uB85C \uBC14\uB00C\uC5B4\uC694.",
    splitSyncInterval: "\uC8FC\uAE30 \uAC19\uC774 \uBC14\uAFB8\uAE30",
    hintSplitSyncInterval: "\uD55C \uCC28\uD2B8\uC758 \uC8FC\uAE30\uB97C \uBC14\uAFB8\uBA74 \uB098\uBA38\uC9C0 \uCC28\uD2B8\uB3C4 \uADF8 \uC8FC\uAE30\uB85C \uBC14\uB00C\uC5B4\uC694.",
    settingsTimeLink: "\uC2DC\uC810 \uC5F0\uB3D9",
    settingsTimeLinkHelp: "\uC2DC\uC810 \uC5F0\uB3D9 \uC124\uBA85 \uBCF4\uAE30",
    hintTimeLink: "\uCE94\uB4E4\uC744 \uD074\uB9AD\uD558\uAC70\uB098 \uCC28\uD2B8\uB97C \uC6C0\uC9C1\uC77C \uB54C, \uB098\uBA38\uC9C0 \uCC28\uD2B8\uB3C4 \uAC19\uC740 \uC2DC\uC810\uC744 \uBCF4\uC5EC \uC904\uC9C0 \uC815\uD574\uC694. \uC8FC\uAE30\uC640 \uD655\uB300 \uC815\uB3C4\uB294 \uCC28\uD2B8\uB9C8\uB2E4 \uADF8\uB300\uB85C\uC608\uC694.",
    timeLinkOff: "\uB044\uAE30",
    timeLinkMark: "\uC2DC\uC810 \uD45C\uC2DC",
    timeLinkJump: "\uD074\uB9AD \uC2DC \uC774\uB3D9",
    timeLinkFollow: "\uD568\uAED8 \uC774\uB3D9",
    hintTimeLinkOff: "\uCC28\uD2B8\uB9C8\uB2E4 \uB530\uB85C \uC6C0\uC9C1\uC5EC\uC694.",
    hintTimeLinkMark: "\uD074\uB9AD\uD55C \uCE94\uB4E4\uC758 \uC2DC\uAC01\uC5D0 \uBAA8\uB4E0 \uCC28\uD2B8\uAC00 \uC138\uB85C \uC810\uC120\uC744 \uADF8\uB824\uC694. \uCC28\uD2B8\uB294 \uC6C0\uC9C1\uC774\uC9C0 \uC54A\uC544\uC694.",
    hintTimeLinkJump: "\uCE94\uB4E4\uC744 \uD074\uB9AD\uD558\uBA74 \uB098\uBA38\uC9C0 \uCC28\uD2B8\uAC00 \uADF8 \uC2DC\uAC01\uC73C\uB85C \uC774\uB3D9\uD574\uC694.",
    hintTimeLinkFollow: "\uD55C \uCC28\uD2B8\uB97C \uC6C0\uC9C1\uC774\uBA74 \uB098\uBA38\uC9C0 \uCC28\uD2B8\uB3C4 \uAC19\uC740 \uC2DC\uAC01\uC73C\uB85C \uB530\uB77C\uC640\uC694.",
    hintReplayWatermark: '\uB9AC\uD50C\uB808\uC774 \uC911\uC5D0\uB294 \uAC00\uACA9 \uC601\uC5ED\uC5D0 "\uB9AC\uD50C\uB808\uC774"\uB97C \uD750\uB9AC\uAC8C \uBCF4\uC5EC\uC918\uC694.',
    undo: "\uB418\uB3CC\uB9AC\uAE30",
    tools: "\uB3C4\uAD6C",
    horizontalAt: "{price}\uC5D0 \uC218\uD3C9\uC120 \uAE0B\uAE30",
    atThisPrice: "\uC774 \uAC00\uACA9\uC5D0\uC11C\u2026",
    resetChart: "\uCC28\uD2B8 \uCD08\uAE30\uD654",
    chartSettingsMore: "\uCC28\uD2B8 \uC124\uC815\u2026",
    redo: "\uB2E4\uC2DC \uC2E4\uD589",
    compare: "\uBE44\uAD50",
    compareSymbol: "\uBE44\uAD50\uD560 \uC885\uBAA9 \uCD94\uAC00",
    removeCompare: "\uBE44\uAD50 \uD574\uC81C",
    replay: "\uB9AC\uD50C\uB808\uC774",
    replayPick: "\uC2DC\uC791\uD560 \uBD09\uC744 \uB204\uB974\uC138\uC694",
    replayPlay: "\uC7AC\uC0DD",
    replayPause: "\uC77C\uC2DC\uC815\uC9C0",
    replayStep: "\uD55C \uBD09 \uC55E\uC73C\uB85C",
    replayExit: "\uB9AC\uD50C\uB808\uC774 \uC885\uB8CC",
    replaySpeed: "\uC18D\uB3C4",
    replayRestart: "\uC2DC\uC791\uD560 \uBD09 \uB2E4\uC2DC \uACE0\uB974\uAE30",
    replayDate: "\uB0A0\uC9DC \uC120\uD0DD",
    replayRandom: "\uBB34\uC791\uC704 \uBD09",
    replayDateTitle: "\uB9AC\uD50C\uB808\uC774 \uC2DC\uC791 \uB0A0\uC9DC",
    replayStartHere: "\uC5EC\uAE30\uC11C \uC2DC\uC791",
    replayPlayRange: "\uC774 \uAD6C\uAC04 \uC7AC\uC0DD",
    replayRangePick: "\uC2DC\uC791\uD560 \uB0A0\uC9DC\uB97C \uB204\uB974\uC138\uC694",
    replayRangeFrom: "{start}\uBD80\uD130",
    replayRangeSpan: "{start} \u2013 {end}",
    replayRangeDays: "{n}\uC77C",
    replayUnsupported: "\uC774 \uCC28\uD2B8 \uC885\uB958\uB294 \uB9AC\uD50C\uB808\uC774\uB97C \uD560 \uC218 \uC5C6\uC5B4\uC694",
    replayShortcutPlay: "Shift+\u2193",
    replayShortcutStep: "Shift+\u2192",
    replayDone: "\uB05D\uAE4C\uC9C0 \uC7AC\uC0DD\uD588\uC5B4\uC694",
    searchIndicators: "\uC9C0\uD45C \uAC80\uC0C9",
    moreTools: "\uB3C4\uAD6C \uB354 \uBCF4\uAE30",
    settingGridH: "\uAC00\uB85C \uACA9\uC790",
    settingGridV: "\uC138\uB85C \uACA9\uC790",
    settingSessionBreaks: "\uC7A5 \uC2DC\uC791 \xB7 \uB9C8\uAC10 \uC120",
    settingSessionBreaksHint: "\uBD84\uBD09\uC5D0\uC11C \uC7A5\uC774 \uC5F4\uB9AC\uACE0 \uB2EB\uD788\uB294 \uC2DC\uAC01\uC5D0 \uC138\uB85C \uC810\uC120",
    settingSessionShade: "\uC7A5\uC678 \uC2DC\uAC04 \uC74C\uC601 (\uD504\uB9AC\xB7\uC560\uD504\uD130\uB9C8\uCF13)",
    settingSessionShadeHint: "\uBD84\uBD09\uC5D0\uC11C \uC815\uADDC\uC7A5 \uBC16(\uD504\uB9AC\xB7\uC560\uD504\uD130\uB9C8\uCF13, \uB125\uC2A4\uD2B8\uB808\uC774\uB4DC) \uCE94\uB4E4\uC758 \uBC30\uACBD\uC744 \uCE60\uD574\uC694",
    settingSessionOpenColor: "\uC7A5 \uC2DC\uC791 \uC120 \uC0C9",
    settingSessionCloseColor: "\uC7A5 \uB9C8\uAC10 \uC120 \uC0C9",
    settingSessionCloseDate: "\uC7A5 \uB9C8\uAC10 \uC120 \uC544\uB798 \uB0A0\uC9DC",
    resetDefaults: "\uAE30\uBCF8\uAC12\uC73C\uB85C",
    done: "\uC644\uB8CC",
    expandDrawbar: "\uADF8\uB9AC\uAE30 \uB3C4\uAD6C \uD3BC\uCE58\uAE30",
    magnet: "\uC790\uC11D \uBAA8\uB4DC (\uC2DC\xB7\uACE0\xB7\uC800\xB7\uC885\uAC00\uC5D0 \uBD99\uC774\uAE30)",
    magnetModes: "\uC790\uC11D \uC138\uAE30",
    magnetWeak: "\uC57D\uD55C \uC790\uC11D",
    magnetWeakSub: "\uC2DC\xB7\uACE0\xB7\uC800\xB7\uC885\uAC00 \uAC00\uAE4C\uC774 \uAC14\uC744 \uB54C\uB9CC \uBD99\uC5B4\uC694",
    magnetStrong: "\uAC15\uD55C \uC790\uC11D",
    magnetStrongSub: "\uD56D\uC0C1 \uAC00\uC7A5 \uAC00\uAE4C\uC6B4 \uC2DC\xB7\uACE0\xB7\uC800\xB7\uC885\uAC00\uC5D0 \uBD99\uC5B4\uC694",
    palette: "\uC0C9 \uACE0\uB974\uAE30",
    paletteCustom: "\uC9C1\uC811 \uACE0\uB974\uAE30",
    paletteRecent: "\uCD5C\uADFC\uC5D0 \uC4F4 \uC0C9",
    resetDrawingLook: "\uAE30\uBCF8 \uBAA8\uC591\uC73C\uB85C \uB418\uB3CC\uB9AC\uAE30",
    remove: "\uC0AD\uC81C",
    color: "\uC0C9\uC0C1",
    customColor: "\uB2E4\uB978 \uC0C9",
    partColors: "\uBD80\uBD84 \uC0C9\uC0C1",
    resetColors: "\uAE30\uBCF8 \uC0C9\uC73C\uB85C",
    templates: "\uD15C\uD50C\uB9BF",
    levels: "\uB808\uBCA8 \uC124\uC815",
    drawingOrder: "\uC21C\uC11C",
    bringToFront: "\uB9E8 \uC55E\uC73C\uB85C",
    bringForward: "\uC55E\uC73C\uB85C",
    sendBackward: "\uB4A4\uB85C",
    sendToBack: "\uB9E8 \uB4A4\uB85C",
    drawingOptions: "\uB3C4\uAD6C \uC124\uC815",
    resetOptions: "\uAE30\uBCF8 \uC124\uC815\uC73C\uB85C",
    levelShown: "\uB808\uBCA8 \uBCF4\uC774\uAE30",
    levelValue: "\uB808\uBCA8 \uAC12",
    levelColor: "\uB808\uBCA8 \uC0C9",
    levelText: "\uBB38\uC790",
    removeLevel: "\uB808\uBCA8 \uBE7C\uAE30",
    addLevel: "\uB808\uBCA8 \uCD94\uAC00",
    resetLevels: "\uAE30\uBCF8 \uB808\uBCA8\uB85C",
    saveTemplate: "\uC9C0\uAE08 \uBAA8\uC591\uC744 \uD15C\uD50C\uB9BF\uC73C\uB85C \uC800\uC7A5",
    templateName: "\uD15C\uD50C\uB9BF \uC774\uB984",
    noTemplates: "\uC774 \uB3C4\uAD6C\uB85C \uC800\uC7A5\uD55C \uD15C\uD50C\uB9BF\uC774 \uC5C6\uC5B4\uC694",
    deleteTemplate: "\uD15C\uD50C\uB9BF \uC9C0\uC6B0\uAE30",
    lineWidth: "\uC120 \uAD75\uAE30",
    lineStyle: "\uC120 \uBAA8\uC591",
    lineSolid: "\uC2E4\uC120",
    lineDashed: "\uD30C\uC120",
    lineDotted: "\uC810\uC120",
    drawingText: "\uD14D\uC2A4\uD2B8",
    textPlaceholder: "\uD14D\uC2A4\uD2B8 \uC785\uB825",
    lock: "\uC7A0\uADF8\uAE30",
    unlock: "\uC7A0\uAE08 \uD480\uAE30",
    duplicate: "\uBCF5\uC81C",
    copyDrawing: "\uBCF5\uC0AC",
    pasteDrawing: "\uBD99\uC5EC\uB123\uAE30",
    moreActions: "\uB354\uBCF4\uAE30",
    moveBar: "\uB04C\uC5B4\uC11C \uC62E\uAE30\uAE30 (\uB450 \uBC88 \uB204\uB974\uBA74 \uC81C\uC790\uB9AC)",
    indicators: "\uC9C0\uD45C",
    addIndicator: "\uC9C0\uD45C \uCD94\uAC00",
    indicatorSettings: "\uC9C0\uD45C \uC124\uC815",
    removeIndicator: "\uC9C0\uD45C \uC0AD\uC81C",
    addIndicatorOn: "\uC774 \uC9C0\uD45C \uC704\uC5D0 \uC9C0\uD45C \uCD94\uAC00",
    onIndicatorSection: "{name} \uC704\uC5D0 \uD45C\uC2DC",
    moveIndicatorUp: "\uC704\uB85C \uC62E\uAE30\uAE30",
    moveIndicatorDown: "\uC544\uB798\uB85C \uC62E\uAE30\uAE30",
    moveToChart: "\uCC28\uD2B8 \uC704\uB85C \uC62E\uAE30\uAE30",
    moveToPane: "\uC544\uB798 \uCE78\uC73C\uB85C \uC62E\uAE30\uAE30",
    placement: "\uC704\uCE58",
    placementMain: "\uCC28\uD2B8 \uC704",
    placementPane: "\uC544\uB798 \uCE78",
    scaleLabel: "\uB208\uAE08",
    scalePrice: "\uAC00\uACA9 \uB208\uAE08",
    scaleOwn: "\uC790\uAE30 \uB208\uAE08 (\uC228\uAE40)",
    scaleLeft: "\uC790\uAE30 \uB208\uAE08 (\uC67C\uCABD\uC5D0 \uD45C\uC2DC)",
    textEditHint: "Enter\uB85C \uC800\uC7A5 \xB7 Shift+Enter \uC904\uBC14\uAFC8 \xB7 Esc \uCDE8\uC18C",
    hideVolume: "\uAC70\uB798\uB7C9 \uC228\uAE30\uAE30",
    volumeSettings: "\uAC70\uB798\uB7C9 \uC124\uC815",
    volumeMa: "\uC774\uB3D9\uD3C9\uADE0\uC120",
    volumeMaNone: "\uAC70\uB798\uB7C9 \uB9C9\uB300 \uC704\uC5D0 \uD3C9\uADE0 \uAC70\uB798\uB7C9 \uC120\uC744 \uADF8\uB824\uC694.",
    addVolumeMa: "\uC774\uB3D9\uD3C9\uADE0\uC120 \uCD94\uAC00",
    volumeDesc: "\uBD09\uB9C8\uB2E4 \uAC70\uB798\uB41C \uC591 (\uAC00\uACA9 \uC544\uB798 \uC601\uC5ED)",
    apply: "\uC801\uC6A9",
    cancel: "\uCDE8\uC18C",
    numbersHint: "\uC27C\uD45C\uB85C \uAD6C\uBD84 (\uC608: 5, 20, 60)",
    show: "\uBCF4\uC774\uAE30",
    hide: "\uC228\uAE30\uAE30",
    collapse: "\uC9C0\uD45C \uC811\uAE30",
    expand: "\uC9C0\uD45C \uD3BC\uCE58\uAE30",
    indicatorCount: "\uC9C0\uD45C",
    addPeriod: "\uAE30\uAC04 \uCD94\uAC00",
    removePeriod: "\uAE30\uAC04 \uC0AD\uC81C",
    period: "\uAE30\uAC04",
    source: "\uAC00\uACA9 \uAE30\uC900",
    inputs: "\uC785\uB825\uAC12",
    style: "\uC2A4\uD0C0\uC77C",
    tabInputs: "\uC778\uD48B",
    tabStyle: "\uBAA8\uC2B5",
    tabVisibility: "\uBCF4\uC784",
    calculation: "\uACC4\uC0B0",
    timeframe: "\uD0C0\uC784\uD504\uB808\uC784",
    timeframeChart: "\uCC28\uD2B8",
    waitClose: "\uD0C0\uC784\uD504\uB808\uC784 \uB9C8\uAC10 \uB300\uAE30",
    timeframeHint: "\uC774 \uC9C0\uD45C\uB97C \uACE0\uB978 \uC2DC\uAC04 \uB2E8\uC704\uC758 \uBD09\uC73C\uB85C \uACC4\uC0B0\uD574\uC694. \uB9C8\uAC10 \uB300\uAE30\uB97C \uCF1C\uBA74 \uB2E4 \uB05D\uB09C \uBD09\uC758 \uAC12\uB9CC \uADF8\uB824\uC11C, \uADF8\uB824\uC9C4 \uC120\uC774 \uB098\uC911\uC5D0 \uBC14\uB00C\uC9C0 \uC54A\uC544\uC694.",
    plotType: "\uADF8\uB9AC\uB294 \uBC29\uC2DD",
    kindLine: "\uC120",
    kindStep: "\uACC4\uB2E8",
    kindArea: "\uC601\uC5ED",
    kindHistogram: "\uD788\uC2A4\uD1A0\uADF8\uB7A8",
    kindColumns: "\uB9C9\uB300",
    kindCircles: "\uC810",
    kindCross: "\uC2ED\uC790",
    indLevels: "\uAE30\uC900\uC120",
    fillBand: "\uBC30\uACBD",
    fillBandUp: "\uC0C1\uC2B9 \uBC30\uACBD",
    fillBandDown: "\uD558\uB77D \uBC30\uACBD",
    outputValues: "\uCD9C\uB825 \uAC12",
    precision: "\uC815\uBC00\uB3C4",
    precisionDefault: "\uAE30\uBCF8\uC124\uC815",
    axisLabels: "\uD504\uB77C\uC774\uC2A4 \uC2A4\uCF00\uC77C \uB77C\uBCA8",
    statusValues: "\uC0C1\uD0DC \uB77C\uC778 \uBC38\uB958",
    inputValues: "\uC785\uB825 \uAC12",
    statusInputs: "\uC0C1\uD0DC \uD45C\uC2DC\uC904\uC758 \uC785\uB825\uAC12",
    visibilityHint: "\uCCB4\uD06C\uD55C \uC2DC\uAC04 \uB2E8\uC704\uC758 \uCC28\uD2B8\uC5D0\uC11C\uB9CC \uBCF4\uC5EC\uC694. \uBC94\uC704\uB97C \uC881\uD788\uBA74 \uADF8 \uC548\uC758 \uC8FC\uAE30\uC5D0\uC11C\uB9CC \uBCF4\uC5EC\uC694 (\uC608: \uBD84 1\u201315).",
    visSeconds: "\uCD08",
    visMinutes: "\uBD84",
    visHours: "\uC2DC\uAC04",
    visDays: "\uC77C",
    visWeeks: "\uC8FC",
    visMonths: "\uAC1C\uC6D4",
    rangeFrom: "\uBD80\uD130",
    rangeTo: "\uAE4C\uC9C0",
    defaults: "\uAE30\uBCF8\uC124\uC815",
    resetIndicator: "\uAE30\uBCF8\uAC12\uC73C\uB85C \uC7AC\uC124\uC815",
    saveDefaults: "\uAE30\uBCF8\uAC12\uC73C\uB85C \uC800\uC7A5",
    forgetDefaults: "\uC800\uC7A5\uD55C \uAE30\uBCF8\uAC12 \uC9C0\uC6B0\uAE30",
    ok: "\uD655\uC778",
    moreToolsUp: "\uC704 \uB3C4\uAD6C \uB354 \uBCF4\uAE30",
    moreToolsDown: "\uC544\uB798 \uB3C4\uAD6C \uB354 \uBCF4\uAE30",
    lockView: "\uCC28\uD2B8 \uACE0\uC815",
    paneAutoScale: "\uC774 \uCE78 \uC790\uB3D9 \uB9DE\uCDA4",
    maximizeLowerPane: "\uC774 \uCE78 \uC804\uCCB4 \uD654\uBA74",
    restoreLowerPane: "\uC804\uCCB4 \uD654\uBA74 \uB2EB\uAE30",
    unlockView: "\uCC28\uD2B8 \uACE0\uC815 \uD480\uAE30",
    hideNavButtons: "\uD655\uB300\xB7\uC774\uB3D9 \uBC84\uD2BC \uC228\uAE30\uAE30",
    lockRatio: "\uAC00\uACA9 \uCD95 \uBE44\uC728 \uACE0\uC815",
    invertScale: "\uB208\uAE08 \uB4A4\uC9D1\uAE30",
    settingAutoScale: "\uC790\uB3D9 \uB9DE\uCDA4",
    hintAutoScale: "\uD654\uBA74\uC5D0 \uBCF4\uC774\uB294 \uCE94\uB4E4\uC5D0 \uB9DE\uCDB0 \uAC00\uACA9 \uCD95\uC744 \uB298\uC774\uACE0 \uC904\uC5EC\uC694. \uAC00\uACA9 \uCD95\uC744 \uB04C\uC5B4 \uC9C1\uC811 \uB9DE\uCD94\uBA74 \uAEBC\uC9C0\uACE0, \uAC00\uACA9 \uCD95\uC744 \uB354\uBE14\uD074\uB9AD\uD558\uBA74 \uB2E4\uC2DC \uCF1C\uC838\uC694.",
    levelValuesLabel: "\uAE30\uC900\uC120 \uAC12",
    note: "\uD14D\uC2A4\uD2B8",
    noteText: "\uD14D\uC2A4\uD2B8 \uC785\uB825",
    bold: "\uAD75\uAC8C",
    italic: "\uAE30\uC6B8\uC784",
    noteH: "\uAC00\uB85C \uC704\uCE58",
    noteV: "\uC138\uB85C \uC704\uCE58",
    alignLeft: "\uC67C\uCABD",
    alignCenter: "\uAC00\uC6B4\uB370",
    alignRight: "\uC624\uB978\uCABD",
    alignTop: "\uC704",
    alignMiddle: "\uAC00\uC6B4\uB370",
    alignBottom: "\uC544\uB798",
    textColor: "\uAE00\uC790 \uC0C9",
    coordinates: "\uC88C\uD45C",
    point: "\uC810",
    price: "\uAC00\uACA9",
    time: "\uC2DC\uAC04",
    // intervals
    intervalTicks: "\uD2F1",
    intervalMinutes: "\uBD84",
    intervalHours: "\uC2DC\uAC04",
    intervalDays: "\uC77C",
    moreIntervals: "\uC2DC\uAC04 \uB2E8\uC704 \uB354\uBCF4\uAE30",
    addFavorite: "\uC990\uACA8\uCC3E\uAE30\uC5D0 \uCD94\uAC00",
    removeFavorite: "\uC990\uACA8\uCC3E\uAE30\uC5D0\uC11C \uC81C\uAC70",
    unsupportedInterval: "\uC774 \uC885\uBAA9\uC740 \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uB294 \uB2E8\uC704",
    // search
    catAll: "\uC804\uCCB4",
    catKrStock: "\uAD6D\uB0B4\uC8FC\uC2DD",
    catUsStock: "\uD574\uC678\uC8FC\uC2DD",
    catCrypto: "\uCF54\uC778",
    catFutures: "\uC120\uBB3C",
    recentSearches: "\uCD5C\uADFC \uAC80\uC0C9",
    browse: "\uB458\uB7EC\uBCF4\uAE30",
    allSymbols: "\uC804\uCCB4",
    favorites: "\uC990\uACA8\uCC3E\uAE30",
    exchanges: "\uAC70\uB798\uC18C",
    showAllIn: "{exchange} {n}\uAC1C \uBAA8\uB450 \uBCF4\uAE30 \u203A",
    noFavorites: "\uC990\uACA8\uCC3E\uAE30\uD55C \uC885\uBAA9\uC774 \uC5C6\uC5B4\uC694. \u2606\uB97C \uB20C\uB7EC \uCD94\uAC00\uD574 \uBCF4\uC138\uC694",
    navigate: "\uC774\uB3D9",
    openAction: "\uC5F4\uAE30",
    clearRecent: "\uC804\uCCB4 \uC0AD\uC81C",
    removeRecent: "\uCD5C\uADFC \uAC80\uC0C9\uC5D0\uC11C \uC0AD\uC81C",
    symbols: "\uC885\uBAA9",
    searching: "\uAC80\uC0C9 \uC911",
    searchHint: "\u2191\u2193 \uC774\uB3D9 \xB7 Enter \uC120\uD0DD \xB7 Esc \uB2EB\uAE30",
    current: "\uD604\uC7AC",
    layout: "\uD654\uBA74 \uBD84\uD560",
    sync: "\uD654\uBA74 \uBD84\uD560 \uB3D9\uAE30\uD654",
    syncCrosshair: "\uC2ED\uC790\uC120",
    syncTime: "\uC2DC\uAC04 \uBC94\uC704",
    syncSymbol: "\uC885\uBAA9",
    syncInterval: "\uC8FC\uAE30",
    syncIndicators: "\uC9C0\uD45C",
    syncHint: "\uCF1C\uBA74 \uBAA8\uB4E0 \uCE78\uC774 \uAC19\uC774 \uC6C0\uC9C1\uC5EC\uC694",
    syncOff: "\uAEBC\uC9D0",
    maximizePane: "\uC774 \uCE78 \uD06C\uAC8C \uBCF4\uAE30",
    movePane: "\uB04C\uC5B4\uC11C \uCE78 \uC704\uCE58 \uBC14\uAFB8\uAE30",
    restorePane: "\uBD84\uD560 \uD654\uBA74\uC73C\uB85C",
    pane: "\uCE78",
    ranges: "\uAE30\uAC04",
    range1D: "1\uC77C",
    range5D: "5\uC77C",
    range1M: "1\uAC1C\uC6D4",
    range3M: "3\uAC1C\uC6D4",
    range6M: "6\uAC1C\uC6D4",
    rangeYTD: "\uC62C\uD574",
    range1Y: "1\uB144",
    range5Y: "5\uB144",
    rangeAll: "\uC804\uCCB4",
    goToDate: "\uB0A0\uC9DC\uB85C \uC774\uB3D9",
    goToDateMore: "\uB0A0\uC9DC\uB85C \uC774\uB3D9\u2026",
    smoothScroll: "\uBD80\uB4DC\uB7EC\uC6B4 \uC2A4\uD06C\uB864\xB7\uD655\uB300",
    today: "\uC624\uB298",
    prevMonth: "\uC774\uC804 \uB2EC",
    nextMonth: "\uB2E4\uC74C \uB2EC",
    prevYear: "1\uB144 \uC804",
    nextYear: "1\uB144 \uD6C4",
    goTo: "\uC774\uB3D9",
    customInterval: "\uC9C1\uC811 \uCD94\uAC00",
    addInterval: "\uCD94\uAC00",
    removeInterval: "\uC0AD\uC81C",
    unitMinutes: "\uBD84",
    unitHours: "\uC2DC\uAC04",
    unitDays: "\uC77C",
    unitWeeks: "\uC8FC",
    unitMonths: "\uAC1C\uC6D4",
    intervalCustom: "\uC9C1\uC811 \uCD94\uAC00\uD55C \uC8FC\uAE30"
  },
  en: {
    searchSymbol: "Symbol search",
    searchPlaceholder: "Search by name or code",
    noResults: "No results",
    close: "Close",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    scrollBack: "Scroll back",
    scrollForward: "Scroll forward",
    resetView: "Reset",
    toRealtime: "Go to realtime",
    screenshot: "Save screenshot",
    fullscreen: "Fullscreen",
    exitFullscreen: "Exit fullscreen",
    open: "O",
    high: "H",
    low: "L",
    close_: "C",
    volume: "Vol",
    chartType: "Chart type",
    candles: "Candles",
    hollowCandles: "Hollow candles",
    heikinAshi: "Heikin Ashi",
    ohlcBars: "Bars",
    line: "Line",
    stepLine: "Step line",
    baseline: "Baseline",
    area: "Area",
    volumeCandles: "Volume candles",
    footprint: "Volume footprint",
    renko: "Renko",
    kagi: "Kagi",
    lineBreak: "Line break",
    pointFigure: "Point & figure",
    drawingTools: "Drawing tools",
    cursor: "Cursor",
    trendline: "Trend line",
    horizontal: "Horizontal line",
    fibonacci: "Fib retracement",
    removeAll: "Remove all drawings",
    keepDrawing: "Stay in drawing mode",
    cursorModes: "Cursors",
    cursorCross: "Cross",
    cursorDot: "Dot",
    cursorArrow: "Arrow",
    cursorDemo: "Demonstration",
    cursorEraser: "Eraser",
    lockAll: "Lock all drawings",
    unlockAll: "Unlock all drawings",
    hideAll: "Hide all drawings",
    showAll: "Show all drawings",
    favoriteTool: "Add to favorites",
    unfavoriteTool: "Remove from favorites",
    favoritesEmpty: "Star a tool in its list to keep it here.",
    favoritesBarShow: "Show favorites bar",
    favoritesBarHide: "Close favorites bar",
    fontSize: "Text size",
    collapseDrawbar: "Hide drawing tools",
    chartSettings: "Chart settings",
    settingsTheme: "Theme",
    settingsCandles: "Candles",
    settingsUpDown: "Up \xB7 Down",
    settingsDisplay: "Display",
    settingsSymbol: "This symbol",
    settingsGrid: "Grid",
    settingUpColor: "Up color",
    settingDownColor: "Down color",
    followTheme: "Use theme color",
    settingHighLow: "High/low markers",
    settingLastPrice: "Last price line",
    settingVolume: "Volume",
    settingOhlcValues: "OHLC values",
    hintOhlcValues: "The bar's open, high, low, close and volume, at the top left under the symbol's name.",
    ohlcAuto: "Auto (by device)",
    ohlcAlways: "Always",
    ohlcCrosshair: "With the crosshair only",
    ohlcOff: "Hidden",
    settingNavButtons: "Zoom & scroll buttons",
    settingCountdown: "Time to bar close",
    settingExtendedPrice: "Pre / after-market price line",
    settingsScale: "Price scale",
    scaleNormal: "Regular",
    scaleLog: "Log",
    scalePercent: "%",
    scalePercentLong: "Percent",
    scaleIndexed: "Indexed to 100",
    scaleIndexedShort: "100",
    settingsChart: "Chart",
    settingBackground: "Background",
    bgSolid: "Solid",
    bgGradient: "Gradient",
    bgGradientBottom: "Background bottom",
    settingGridColor: "Grid",
    settingPaneBorder: "Pane separators",
    settingCrosshair: "Crosshair",
    settingAxisText: "Axis text",
    settingAxisBg: "Axis background",
    settingUpBody: "Up candles",
    settingDownBody: "Down candles",
    hintUpDownColor: "Used for orders, positions and the last price. Candles use it too unless they have their own color.",
    hintCandleColor: "Only the candles. Orders, positions and the last price keep the up and down colors.",
    settingUpBorder: "Up borders",
    settingDownBorder: "Down borders",
    settingUpWick: "Up wicks",
    settingDownWick: "Down wicks",
    settingVolumeUp: "Up volume",
    settingVolumeDown: "Down volume",
    settingVolumeOpacity: "Opacity",
    settingsTabLook: "Appearance",
    settingsTabMotion: "Animation",
    settingsWatermark: "Watermark",
    settingsPreview: "Preview",
    settingsPreviewHint: "Changes show here right away. Drag or scroll to try them.",
    settingZoomAnimation: "Zoom animation",
    settingScrollInertia: "Scroll inertia",
    settingTouchCrosshairSnap: "Snap touch crosshair to close",
    settingAxisAnimation: "Price axis animation",
    settingPriceAnimation: "Price change animation",
    settingDrawOnLoad: "Draw-in on load",
    settingSymbolWatermark: "Symbol watermark",
    settingReplayWatermark: "Replay watermark",
    hintZoomAnimation: "Wheel zoom eases in instead of jumping.",
    hintScrollInertia: "A mouse drag let go glides on a little. Off: the chart stops where you let go.",
    hintTouchCrosshairSnap: "On a phone, a long press puts the crosshair's price line on the bar's close so your finger doesn't hide it. Off: it follows your finger up and down.",
    hintAxisAnimation: "The price axis slides to its new range as the visible candles change, instead of jumping.",
    hintPriceAnimation: "A new price slides the last candle and the last-price line to it.",
    hintDrawOnLoad: "Candles draw in from the left when a symbol or interval loads.",
    hintSymbolWatermark: "The symbol and interval, faint in the middle of the price pane.",
    settingsSplitLayout: "Layout",
    settingsScope: "Apply to",
    scopeOne: "This chart",
    scopeAll: "All charts",
    hintScopeOne: "Changes apply to the selected chart only.",
    hintScopeAll: "Changes apply to every chart on screen.",
    settingsAxis: "Scale",
    settingsPriceMarks: "Price marks",
    settingsShown: "Shown",
    settingsControl: "Controls",
    settingsSplit: "Change together",
    splitSyncCrosshair: "Crosshair on every chart",
    hintSplitSyncCrosshair: "Hovering one chart shows a line at the same time on the others.",
    splitSyncSymbol: "Symbol on every chart",
    hintSplitSyncSymbol: "Changing one chart\u2019s symbol changes the others\u2019 too.",
    splitSyncInterval: "Interval on every chart",
    hintSplitSyncInterval: "Changing one chart\u2019s interval changes the others\u2019 too.",
    settingsTimeLink: "Time link",
    settingsTimeLinkHelp: "What these do",
    hintTimeLink: "Whether the other charts show the same moment when you click a candle or move a chart. Each keeps its own interval and zoom.",
    timeLinkOff: "Off",
    timeLinkMark: "Mark",
    timeLinkJump: "Jump on click",
    timeLinkFollow: "Move together",
    hintTimeLinkOff: "Each chart moves on its own.",
    hintTimeLinkMark: "A clicked candle\u2019s time gets a dashed line on every chart. Nothing moves.",
    hintTimeLinkJump: "Clicking a candle takes the other charts to its time.",
    hintTimeLinkFollow: "Moving one chart moves the others to the same time.",
    hintReplayWatermark: '"Replay", faint in the price pane while a replay runs.',
    undo: "Undo",
    tools: "Tools",
    horizontalAt: "Horizontal line at {price}",
    atThisPrice: "At this price\u2026",
    resetChart: "Reset chart",
    chartSettingsMore: "Chart settings\u2026",
    redo: "Redo",
    compare: "Compare",
    compareSymbol: "Add symbol to compare",
    removeCompare: "Remove comparison",
    replay: "Replay",
    replayPick: "Click the bar to start from",
    replayPlay: "Play",
    replayPause: "Pause",
    replayStep: "Step forward",
    replayExit: "Exit replay",
    replaySpeed: "Speed",
    replayRestart: "Pick a new start bar",
    replayDate: "Select date",
    replayRandom: "Random bar",
    replayDateTitle: "Replay start date",
    replayStartHere: "Start here",
    replayPlayRange: "Play this range",
    replayRangePick: "Tap the day to start from",
    replayRangeFrom: "From {start}",
    replayRangeSpan: "{start} \u2013 {end}",
    replayRangeDays: "{n} days",
    replayUnsupported: "Replay isn't available for this chart type",
    replayShortcutPlay: "Shift+\u2193",
    replayShortcutStep: "Shift+\u2192",
    replayDone: "Reached the end",
    searchIndicators: "Search indicators",
    moreTools: "More tools",
    settingGridH: "Horizontal grid",
    settingGridV: "Vertical grid",
    settingSessionBreaks: "Session open \xB7 close lines",
    settingSessionBreaksHint: "Dashed vertical lines where each session opens and closes, on intraday intervals",
    settingSessionShade: "Extended-hours shading",
    settingSessionShadeHint: "On intraday intervals, a shaded background behind pre-market and after-hours bars",
    settingSessionOpenColor: "Session open line",
    settingSessionCloseColor: "Session close line",
    settingSessionCloseDate: "Date under the close line",
    resetDefaults: "Reset",
    done: "Done",
    expandDrawbar: "Show drawing tools",
    magnet: "Magnet (snap to OHLC)",
    magnetModes: "Magnet strength",
    magnetWeak: "Weak magnet",
    magnetWeakSub: "Snaps only near an open, high, low or close",
    magnetStrong: "Strong magnet",
    magnetStrongSub: "Always snaps to the nearest open, high, low or close",
    palette: "Pick a color",
    paletteCustom: "Custom\u2026",
    paletteRecent: "Recent",
    resetDrawingLook: "Back to the default look",
    remove: "Remove",
    color: "Color",
    customColor: "Other color",
    partColors: "Part colors",
    resetColors: "Reset colors",
    templates: "Templates",
    levels: "Levels",
    drawingOrder: "Order",
    bringToFront: "Bring to front",
    bringForward: "Bring forward",
    sendBackward: "Send backward",
    sendToBack: "Send to back",
    drawingOptions: "Settings",
    resetOptions: "Default settings",
    levelShown: "Show level",
    levelValue: "Level value",
    levelColor: "Level color",
    levelText: "Text",
    removeLevel: "Remove level",
    addLevel: "Add level",
    resetLevels: "Default levels",
    saveTemplate: "Save this look as a template",
    templateName: "Template name",
    noTemplates: "No templates for this tool yet",
    deleteTemplate: "Delete template",
    lineWidth: "Line width",
    lineStyle: "Line style",
    lineSolid: "Solid",
    lineDashed: "Dashed",
    lineDotted: "Dotted",
    drawingText: "Text",
    textPlaceholder: "Type text",
    lock: "Lock",
    unlock: "Unlock",
    duplicate: "Duplicate",
    copyDrawing: "Copy",
    pasteDrawing: "Paste",
    moreActions: "More",
    moveBar: "Drag to move (double-click to reset)",
    indicators: "Indicators",
    addIndicator: "Add indicator",
    indicatorSettings: "Indicator settings",
    removeIndicator: "Remove indicator",
    addIndicatorOn: "Add indicator on this",
    onIndicatorSection: "Drawn on {name}",
    moveIndicatorUp: "Move up",
    moveIndicatorDown: "Move down",
    moveToChart: "Move onto the chart",
    moveToPane: "Move to its own pane",
    placement: "Place",
    placementMain: "On the chart",
    placementPane: "Own pane",
    scaleLabel: "Scale",
    scalePrice: "Price scale",
    scaleOwn: "Own scale (hidden)",
    scaleLeft: "Own scale (on the left)",
    textEditHint: "Enter to save \xB7 Shift+Enter for a new line \xB7 Esc to cancel",
    hideVolume: "Hide volume",
    volumeSettings: "Volume settings",
    volumeMa: "Moving average",
    volumeMaNone: "Draws the average volume as a line over the volume bars.",
    addVolumeMa: "Add moving average",
    volumeDesc: "How much traded in each bar (pane under the price)",
    apply: "Apply",
    cancel: "Cancel",
    numbersHint: "Comma separated (e.g. 5, 20, 60)",
    show: "Show",
    hide: "Hide",
    collapse: "Collapse indicators",
    expand: "Expand indicators",
    indicatorCount: "Indicators",
    addPeriod: "Add period",
    removePeriod: "Remove period",
    period: "Period",
    source: "Source",
    inputs: "Inputs",
    style: "Style",
    tabInputs: "Inputs",
    tabStyle: "Style",
    tabVisibility: "Visibility",
    calculation: "Calculation",
    timeframe: "Timeframe",
    timeframeChart: "Chart",
    waitClose: "Wait for timeframe closes",
    timeframeHint: "Computed on bars of the chosen interval. Waiting for closes draws only finished bars, so what is drawn never changes.",
    plotType: "Plot type",
    kindLine: "Line",
    kindStep: "Step line",
    kindArea: "Area",
    kindHistogram: "Histogram",
    kindColumns: "Columns",
    kindCircles: "Circles",
    kindCross: "Cross",
    indLevels: "Levels",
    fillBand: "Background",
    fillBandUp: "Up fill",
    fillBandDown: "Down fill",
    outputValues: "Output values",
    precision: "Precision",
    precisionDefault: "Default",
    axisLabels: "Labels on price scale",
    statusValues: "Values in status line",
    inputValues: "Input values",
    statusInputs: "Inputs in status line",
    visibilityHint: "Shown only on charts of the checked units; narrow a range to show it only on those intervals (e.g. minutes 1\u201315).",
    visSeconds: "Seconds",
    visMinutes: "Minutes",
    visHours: "Hours",
    visDays: "Days",
    visWeeks: "Weeks",
    visMonths: "Months",
    rangeFrom: "from",
    rangeTo: "to",
    defaults: "Defaults",
    resetIndicator: "Reset settings",
    saveDefaults: "Save as default",
    forgetDefaults: "Forget saved default",
    ok: "Ok",
    moreToolsUp: "More tools above",
    moreToolsDown: "More tools below",
    lockView: "Lock chart",
    paneAutoScale: "Auto-fit this pane",
    maximizeLowerPane: "Full screen this pane",
    restoreLowerPane: "Exit pane full screen",
    unlockView: "Unlock chart",
    hideNavButtons: "Hide zoom & scroll buttons",
    lockRatio: "Lock price to bar ratio",
    invertScale: "Invert scale",
    settingAutoScale: "Auto (fit to screen)",
    hintAutoScale: "The price axis stretches to fit the candles on screen. Dragging the axis turns it off; double-click the axis to turn it back on.",
    levelValuesLabel: "Level values",
    note: "Text",
    noteText: "Type text",
    bold: "Bold",
    italic: "Italic",
    noteH: "Horizontal",
    noteV: "Vertical",
    alignLeft: "Left",
    alignCenter: "Center",
    alignRight: "Right",
    alignTop: "Top",
    alignMiddle: "Middle",
    alignBottom: "Bottom",
    textColor: "Text color",
    coordinates: "Coordinates",
    point: "Point",
    price: "Price",
    time: "Time",
    intervalTicks: "Ticks",
    intervalMinutes: "Minutes",
    intervalHours: "Hours",
    intervalDays: "Days",
    moreIntervals: "More intervals",
    addFavorite: "Add to favorites",
    removeFavorite: "Remove from favorites",
    unsupportedInterval: "Not available for this symbol",
    catAll: "All",
    catKrStock: "KR stocks",
    catUsStock: "Global stocks",
    catCrypto: "Crypto",
    catFutures: "Futures",
    recentSearches: "Recent",
    browse: "Browse",
    allSymbols: "All",
    favorites: "Favorites",
    exchanges: "Exchanges",
    showAllIn: "All {n} on {exchange} \u203A",
    noFavorites: "No favorites yet \u2014 tap \u2606 to add one",
    navigate: "navigate",
    openAction: "open",
    clearRecent: "Clear",
    removeRecent: "Remove from recent",
    symbols: "Symbols",
    searching: "Searching",
    searchHint: "\u2191\u2193 navigate \xB7 Enter select \xB7 Esc close",
    current: "Current",
    layout: "Layout",
    sync: "Split sync",
    syncCrosshair: "Crosshair",
    syncTime: "Time range",
    syncSymbol: "Symbol",
    syncInterval: "Interval",
    syncIndicators: "Indicators",
    syncHint: "Linked panes move together",
    syncOff: "Off",
    maximizePane: "Maximize pane",
    movePane: "Drag to swap panes",
    restorePane: "Back to split view",
    pane: "Pane",
    ranges: "Range",
    range1D: "1D",
    range5D: "5D",
    range1M: "1M",
    range3M: "3M",
    range6M: "6M",
    rangeYTD: "YTD",
    range1Y: "1Y",
    range5Y: "5Y",
    rangeAll: "All",
    goToDate: "Go to date",
    goToDateMore: "Go to date\u2026",
    smoothScroll: "Smooth scroll & zoom",
    today: "Today",
    prevMonth: "Previous month",
    nextMonth: "Next month",
    prevYear: "A year back",
    nextYear: "A year ahead",
    goTo: "Go",
    customInterval: "Add custom",
    addInterval: "Add",
    removeInterval: "Remove",
    unitMinutes: "minutes",
    unitHours: "hours",
    unitDays: "days",
    unitWeeks: "weeks",
    unitMonths: "months",
    intervalCustom: "Custom intervals"
  }
};
var merged = /* @__PURE__ */ new WeakMap();
var builtin = (locale) => /^ko\b/i.test(locale) ? STRINGS.ko : STRINGS.en;
function stringsOf(s3) {
  if (!s3.strings) return builtin(s3.locale);
  let byLocale = merged.get(s3.strings);
  if (!byLocale) merged.set(s3.strings, byLocale = {});
  return byLocale[s3.locale] ??= { ...builtin(s3.locale), ...s3.strings };
}

// ../../node_modules/.pnpm/preact@11.3.0/node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs
var f3 = /* @__PURE__ */ Symbol.for("pv");
var o3 = 0;
function a3(t3, e3, n2, u3, a4, i3) {
  e3 || (e3 = {});
  var c3, l3, p3 = e3;
  if ("ref" in p3 && "function" != typeof t3) for (l3 in p3 = {}, e3) "ref" == l3 ? c3 = e3[l3] : p3[l3] = e3[l3];
  var s3 = { type: t3, props: p3, key: n2, ref: c3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: f3, __v: --o3, __i: -1, __u: 0 };
  return (a4 || i3) && (s3.__source = a4, s3.__self = i3), n.vnode && n.vnode(s3), s3;
}

// src/components/interval-visibility.tsx
var INTERVAL_UNITS = [
  { unit: "seconds", max: 59, label: (t3) => t3.visSeconds },
  { unit: "minutes", max: 59, label: (t3) => t3.visMinutes },
  { unit: "hours", max: 24, label: (t3) => t3.visHours },
  { unit: "days", max: 366, label: (t3) => t3.visDays },
  { unit: "weeks", max: 52, label: (t3) => t3.visWeeks },
  { unit: "months", max: 12, label: (t3) => t3.visMonths }
];
function cleanIntervals(v3) {
  if (!v3) return void 0;
  const out = {};
  for (const { unit, max } of INTERVAL_UNITS) {
    const rule = v3[unit];
    if (rule === void 0) continue;
    if (rule === false) out[unit] = false;
    else {
      const lo = Math.max(1, Math.min(max, Math.round(rule[0]) || 1));
      const hi = Math.max(lo, Math.min(max, Math.round(rule[1]) || max));
      if (lo !== 1 || hi !== max) out[unit] = [lo, hi];
    }
  }
  return Object.keys(out).length ? out : void 0;
}
function IntervalVisibilityEditor({ t: t3, value, onChange }) {
  const v3 = value ?? {};
  const set = (unit, rule) => {
    const next = { ...v3 };
    if (rule === void 0) delete next[unit];
    else next[unit] = rule;
    onChange(next);
  };
  return /* @__PURE__ */ a3("div", { class: "fnc-rows fnc-vis", children: INTERVAL_UNITS.map(({ unit, max, label }) => {
    const rule = v3[unit];
    const on = rule !== false;
    const [lo, hi] = Array.isArray(rule) ? rule : [1, max];
    return /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
      /* @__PURE__ */ a3("label", { class: "fnc-vis-unit", children: [
        /* @__PURE__ */ a3("input", { type: "checkbox", class: "fnc-check", checked: on, onChange: (e3) => set(unit, e3.currentTarget.checked ? void 0 : false) }),
        label(t3)
      ] }),
      /* @__PURE__ */ a3(
        "input",
        {
          class: "fnc-input fnc-input-num",
          inputMode: "numeric",
          value: String(lo),
          disabled: !on,
          "aria-label": `${label(t3)} ${t3.rangeFrom}`,
          onChange: (e3) => set(unit, [Number(e3.currentTarget.value) || 1, hi])
        }
      ),
      /* @__PURE__ */ a3("span", { class: "fnc-vis-dash", children: "\u2013" }),
      /* @__PURE__ */ a3(
        "input",
        {
          class: "fnc-input fnc-input-num",
          inputMode: "numeric",
          value: String(hi),
          disabled: !on,
          "aria-label": `${label(t3)} ${t3.rangeTo}`,
          onChange: (e3) => set(unit, [lo, Number(e3.currentTarget.value) || max])
        }
      )
    ] });
  }) });
}

// src/shell.ts
import { darkTheme, directionColors, lightTheme } from "./core.js";

// src/storage.ts
function createStorage(prefix) {
  const memory = /* @__PURE__ */ new Map();
  const ls = (() => {
    try {
      return prefix && typeof localStorage !== "undefined" ? localStorage : null;
    } catch {
      return null;
    }
  })();
  const full = (key) => `${prefix}:${key}`;
  return {
    get(key, fallback) {
      try {
        const raw = ls ? ls.getItem(full(key)) : memory.get(key) ?? null;
        return raw === null ? fallback : JSON.parse(raw);
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      const raw = JSON.stringify(value);
      try {
        if (ls) ls.setItem(full(key), raw);
        else memory.set(key, raw);
      } catch {
        memory.set(key, raw);
      }
    }
  };
}

// src/styles.ts
var CSS = (
  /* css */
  `
.fnc-root {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
  background: var(--fnc-bg);
  color: var(--fnc-text);
  font-family: var(--fnc-font);
  font-size: 14px;
  line-height: 1.4;
  -webkit-font-smoothing: antialiased;
  overflow: hidden;
}
.fnc-root *, .fnc-root *::before, .fnc-root *::after { box-sizing: border-box; }
.fnc-root.fnc-pseudo-fullscreen { position: fixed; inset: 0; z-index: 2147483000; }
:where(.fnc-root) button {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  margin: 0;
  padding: 0;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.fnc-root button:focus-visible { outline: 2px solid var(--fnc-accent); outline-offset: 1px; }

/* \u2500\u2500 Toolbar \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-toolbar {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 48px;
  padding: 0 8px;
  border-bottom: 1px solid var(--fnc-border);
  flex: none;
}
.fnc-symbol {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  max-width: 220px;
  padding: 0 10px 0 8px;
  border-radius: var(--fnc-radius);
  font-weight: 700;
  font-size: 15px;
  /* The symbol gives way first when the toolbar is tight: its name truncates, never overlaps. */
  flex: 0 1 auto;
  min-width: 36px;
  overflow: hidden;
}
.fnc-symbol .fnc-icon { color: var(--fnc-text-2); display: flex; }
.fnc-symbol-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fnc-symbol:not(:disabled):hover, .fnc-btn:hover, .fnc-chip:hover { background: var(--fnc-surface); }
.fnc-symbol:disabled { cursor: default; }
.fnc-sep { width: 1px; height: 20px; background: var(--fnc-border); margin: 0 4px; flex: none; }
.fnc-intervals {
  display: flex;
  gap: 2px;
  overflow-x: auto;
  scrollbar-width: none;
  min-width: 0;
}
.fnc-intervals::-webkit-scrollbar { display: none; }
.fnc-chip {
  height: 32px;
  padding: 0 10px;
  border-radius: var(--fnc-radius);
  font-size: 13px;
  font-weight: 600;
  color: var(--fnc-text-2);
  white-space: nowrap;
  flex: none;
}
.fnc-chip[aria-pressed='true'] { color: var(--fnc-text); background: var(--fnc-surface); }
.fnc-spacer { flex: 1; min-width: 8px; }
.fnc-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: var(--fnc-radius);
  color: var(--fnc-text-2);
  flex: none;
}
.fnc-btn:hover { color: var(--fnc-text); }
.fnc-btn[aria-pressed='true'] { color: var(--fnc-text); background: var(--fnc-surface); }
.fnc-btn:disabled { opacity: 0.35; cursor: default; background: none; }
.fnc-btn-wide { width: auto; gap: 2px; padding: 0 6px 0 8px; }
.fnc-btn-drawbar { display: none; }
.fnc-btn-label { font-size: 13px; font-weight: 600; gap: 4px; padding: 0 10px 0 8px; }

.fnc-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  border-radius: 50%;
  object-fit: cover;
  font-weight: 700;
  line-height: 1;
  background: var(--fnc-surface);
}

/* \u2500\u2500 Menus \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-menu-wrap { position: relative; flex: none; }
.fnc-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 20;
  display: flex;
  flex-direction: column;
  min-width: 140px;
  padding: 6px;
  border-radius: 12px;
  background: var(--fnc-bg);
  box-shadow: 0 8px 28px rgb(0 0 0 / 0.16), 0 0 0 1px var(--fnc-border);
}
.fnc-menu-item {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 36px;
  padding: 0 10px;
  border-radius: var(--fnc-radius);
  font-size: 14px;
  color: var(--fnc-text-2);
  text-align: left;
}
.fnc-menu-item:hover, .fnc-menu-item[aria-checked='true'] { background: var(--fnc-surface); color: var(--fnc-text); }

/* \u2500\u2500 Chart body & overlays \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-body { position: relative; display: flex; flex: 1; min-height: 0; }
.fnc-main { position: relative; display: flex; flex-direction: column; flex: 1; min-width: 0; min-height: 0; }
.fnc-stage { position: relative; flex: 1; min-width: 0; min-height: 0; }
.fnc-slot-bottom { flex: none; min-width: 0; }
.fnc-chart-host, .fnc-overlay { position: absolute; inset: 0; }

/* \u2500\u2500 Drawing tool bar (left) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
/* Folding (desktop): the bar's column narrows to the tab while the bar slides out to the left, and
   back \u2014 the chart widens and narrows along with it instead of jumping. The column says it's folded
   (data-collapsed, set by DrawingToolbar); the bar sits in it absolutely so it can slide. */
.fnc-drawbar-host { position: relative; flex: none; display: flex; width: 48px; }
/* Only once it's on screen: a bar folded last time opens the page folded, without sliding shut. */
.fnc-drawbar-host[data-fold-ready] { transition: width 0.24s cubic-bezier(0.22, 0.61, 0.36, 1); }
.fnc-drawbar-host[data-collapsed='true'] { width: 16px; }
.fnc-drawbar-host > .fnc-drawbar { position: absolute; top: 0; bottom: 0; left: 0; }
.fnc-drawbar-host[data-fold-ready] > .fnc-drawbar { transition: transform 0.24s cubic-bezier(0.22, 0.61, 0.36, 1), opacity 0.2s ease, visibility 0s; }
.fnc-drawbar {
  /* Above the plot, so a tool list tab (it sticks out over the chart) can be clicked. */
  position: relative;
  z-index: 5;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  width: 48px;
  padding: 8px 0;
  border-right: 1px solid var(--fnc-border);
  background: var(--fnc-bg);
}
.fnc-hsep { width: 20px; height: 1px; background: var(--fnc-border); margin: 4px 0; flex: none; }
/* Too short for every tool (DrawingToolbar sets data-fit): closer buttons, then scrolling. */
.fnc-drawbar[data-fit] { gap: 2px; padding: 4px 0; }
.fnc-drawbar[data-fit] .fnc-btn { width: 32px; height: 32px; }
.fnc-drawbar[data-fit] .fnc-hsep { margin: 2px 0; }
.fnc-drawbar[data-fit='scroll'] { overflow-y: auto; scrollbar-width: none; }
.fnc-drawbar[data-fit='scroll']::-webkit-scrollbar { display: none; }
/* More tools that way: a strip stuck to the bar's top / bottom edge, fading the tools under it. */
.fnc-drawbar-more {
  position: sticky;
  z-index: 1;
  flex: none;
  display: grid;
  place-items: center;
  width: 100%;
  height: 24px;
  margin: -4px 0;
  color: var(--fnc-text-2);
  background: var(--fnc-bg);
}
.fnc-drawbar-more.is-up { top: -4px; box-shadow: 0 6px 8px -4px var(--fnc-bg); }
.fnc-drawbar-more.is-down { bottom: -4px; box-shadow: 0 -6px 8px -4px var(--fnc-bg); }
.fnc-drawbar-more:hover { color: var(--fnc-text); }

/* Selected drawing: floating color/delete bar */
.fnc-selbar {
  position: absolute;
  top: 8px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 4px 4px 10px;
  transform: translateX(-50%);
  border-radius: calc(var(--fnc-radius) + 4px);
  background: var(--fnc-bg);
  box-shadow: 0 2px 12px rgb(0 0 0 / 0.12), 0 0 0 1px var(--fnc-border);
  pointer-events: auto;
}
.fnc-swatch {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  flex: none;
}
.fnc-swatch[aria-pressed='true'] { box-shadow: 0 0 0 2px var(--fnc-bg), 0 0 0 4px var(--fnc-text-2); }
.fnc-selbar .fnc-btn { width: 32px; height: 32px; }
.fnc-selbar { padding-left: 4px; }
.fnc-selbar-grip { cursor: grab; touch-action: none; }
.fnc-selbar-grip:active { cursor: grabbing; }
.fnc-swatch-add { position: relative; display: grid; place-items: center; box-sizing: border-box; overflow: hidden; border: 1px dashed var(--fnc-text-2); color: var(--fnc-text-2); cursor: pointer; }
.fnc-swatch-add svg { display: block; }
.fnc-swatch-add input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; }
.fnc-selbar-menu { position: relative; }
.fnc-selbar-pop { top: calc(100% + 6px); left: 50%; transform: translateX(-50%); min-width: 110px; }
.fnc-selbar-pop .fnc-menu-item { gap: 10px; }
.fnc-part-menu { min-width: 150px; max-height: 320px; overflow-y: auto; }
.fnc-part { position: relative; cursor: pointer; }
.fnc-part .fnc-swatch { width: 14px; height: 14px; box-shadow: 0 0 0 1px var(--fnc-border); }
.fnc-part input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; }
.fnc-part-reset { margin-top: 4px; border-top: 1px solid var(--fnc-border); color: var(--fnc-text-2); }
.fnc-selbar-text { width: 150px; height: 28px; padding: 0 8px; border: 1px solid var(--fnc-border); border-radius: var(--fnc-radius); background: var(--fnc-surface); color: var(--fnc-text); font: inherit; font-size: 13px; outline: none; }
.fnc-selbar-text:focus { border-color: var(--fnc-text-2); }
.fnc-text-edit { position: absolute; z-index: 30; display: flex; flex-direction: column; gap: 4px; pointer-events: auto; }
.fnc-text-edit textarea { width: 100%; min-height: 32px; padding: 6px 8px; border: 1px solid var(--fnc-text-2); border-radius: var(--fnc-radius); background: var(--fnc-surface); color: var(--fnc-text); font: inherit; font-size: 13px; line-height: 20px; resize: none; outline: none; box-shadow: var(--fnc-shadow, 0 6px 20px rgba(0,0,0,.25)); }
.fnc-text-edit small { color: var(--fnc-text-3, var(--fnc-text-2)); font-size: 11px; white-space: nowrap; text-shadow: 0 0 3px var(--fnc-bg, transparent); }
.fnc-overlay { pointer-events: none; }
.fnc-overlay button { pointer-events: auto; }

.fnc-legend {
  position: absolute;
  left: 12px;
  top: 8px;
  right: 80px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 12px;
  color: var(--fnc-text-2);
  font-variant-numeric: tabular-nums;
}
.fnc-legend-title { display: flex; align-items: center; gap: 6px; font-size: 13px; }
.fnc-legend-title b { color: var(--fnc-text); font-weight: 700; }
.fnc-legend-delay { padding: 0 6px; border: 1px solid var(--fnc-border); border-radius: 5px; font-size: 11px; font-weight: 600; line-height: 16px; white-space: nowrap; }
.fnc-legend-values { display: flex; flex-wrap: wrap; gap: 0 10px; }
.fnc-legend-values b { font-weight: 600; }
/* legendValues: 'crosshair' \u2014 over the chart while it shows, so it gets a backing. */
.fnc-legend-values-float {
  width: fit-content;
  margin-left: -4px;
  padding: 0 4px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--fnc-bg) 88%, transparent);
}
/* \u2026and the indicator rows' values with it: each row gets the same backing while they show. */
.fnc-legend.is-tracking .fnc-ind {
  width: fit-content;
  margin-left: -4px;
  padding: 0 4px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--fnc-bg) 88%, transparent);
}
/* Indicator legend rows */
.fnc-ind {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 8px;
  min-height: 20px;
  pointer-events: auto;
  width: fit-content;
  max-width: 100%;
  border-radius: 6px;
}
.fnc-ind-title { color: var(--fnc-text-2); }
.fnc-volume-ma { color: var(--fnc-text-2); white-space: nowrap; }
.fnc-volume-ma b { font-weight: 600; }
.fnc-ind-hidden .fnc-ind-title { opacity: 0.5; text-decoration: line-through; }
.fnc-ind-eye { margin-left: -4px; }
.fnc-ind-hidden .fnc-ind-eye { color: var(--fnc-text-2); opacity: 0.7; }
.fnc-ind-collapse, .fnc-ind-handle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: fit-content;
  height: 20px;
  margin-top: 2px;
  border-radius: 6px;
  color: var(--fnc-text-2);
  pointer-events: auto;
}
.fnc-ind-collapse { width: 24px; margin-left: -4px; }
.fnc-ind-collapse:hover, .fnc-ind-handle:hover { background: var(--fnc-surface); color: var(--fnc-text); }
/* Collapsed: a small horizontal bar centered in a comfortable tap target. */
.fnc-ind-handle { width: 40px; margin-left: -6px; }
.fnc-ind-handle span { width: 24px; height: 4px; border-radius: 2px; background: currentColor; opacity: 0.55; }
.fnc-ind-handle:hover span { opacity: 0.9; }
.fnc-ind b { font-weight: 600; }
/* \uCC28\uD2B8 \uC704 \uCEE8\uD2B8\uB864: small, in the row's text size. */
.fnc-ind-controls { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 4px; }
.fnc-ind-toggle, .fnc-ind-select, .fnc-ind-step {
  height: 20px;
  border: 1px solid var(--fnc-border);
  border-radius: 6px;
  background: var(--fnc-bg);
  color: var(--fnc-text-2);
  font: inherit;
  font-size: 11.5px;
}
.fnc-ind-toggle { padding: 0 7px; cursor: pointer; }
.fnc-ind-toggle:hover, .fnc-ind-select:hover, .fnc-ind-step button:hover { color: var(--fnc-text); }
.fnc-ind-toggle[aria-pressed='true'] { border-color: var(--fnc-accent); background: color-mix(in srgb, var(--fnc-accent) 14%, transparent); color: var(--fnc-accent); }
.fnc-ind-select { padding: 0 2px 0 5px; cursor: pointer; }
.fnc-ind-step { display: inline-flex; align-items: center; }
.fnc-ind-step button { width: 18px; height: 18px; border: 0; background: none; color: var(--fnc-text-2); font: inherit; cursor: pointer; }
.fnc-ind-step button:disabled { opacity: 0.35; cursor: default; }
.fnc-ind-step b { min-width: 22px; color: var(--fnc-text); text-align: center; font-variant-numeric: tabular-nums; }
.fnc-ind-actions { display: inline-flex; gap: 2px; opacity: 0; transition: opacity 0.12s; }
.fnc-ind:hover .fnc-ind-actions, .fnc-ind:focus-within .fnc-ind-actions { opacity: 1; }
.fnc-ind-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 6px;
  color: var(--fnc-text-2);
}
.fnc-ind-btn:hover { background: var(--fnc-surface); color: var(--fnc-text); }
.fnc-ind { cursor: pointer; }
.fnc-ind:hover .fnc-ind-title { color: var(--fnc-text); }
/* Selected by a click on its line (Chart.selectedIndicator): a ring around the row, its buttons out. */
.fnc-ind.is-selected { background: color-mix(in srgb, var(--fnc-bg) 88%, transparent); box-shadow: 0 0 0 1px color-mix(in srgb, var(--fnc-accent) 55%, transparent); padding-right: 2px; }
.fnc-ind.is-selected .fnc-ind-title { color: var(--fnc-text); }
.fnc-ind.is-selected .fnc-ind-actions { opacity: 1; }
/* Touch (no hover): the row's buttons come out when the row is tapped (useRowTouch); a long press
   opens its settings. No text selection or callout from that press. */
@media (hover: none) {
  .fnc-ind-actions { display: none; }
  .fnc-ind.is-touched .fnc-ind-actions, .fnc-ind.is-selected .fnc-ind-actions { display: inline-flex; opacity: 1; }
  .fnc-ind.is-touched { background: color-mix(in srgb, var(--fnc-bg) 88%, transparent); box-shadow: 0 0 0 1px var(--fnc-border); padding-right: 2px; }
  .fnc-ind { -webkit-touch-callout: none; user-select: none; -webkit-user-select: none; }
}
.fnc-pane-legend { right: auto; }

/* \u2500\u2500 Thin, quiet scrollbars for every scroll area in the widget \u2500\u2500 */
.fnc-root .fnc-scroll, .fnc-root .fnc-menu, .fnc-root .fnc-dialog form {
  scrollbar-width: thin;
  scrollbar-color: var(--fnc-border) transparent;
}
.fnc-root ::-webkit-scrollbar { width: 10px; height: 10px; }
.fnc-root ::-webkit-scrollbar-track { background: transparent; }
.fnc-root ::-webkit-scrollbar-thumb {
  background: var(--fnc-border);
  border-radius: 10px;
  border: 3px solid transparent;
  background-clip: padding-box;
}
.fnc-root ::-webkit-scrollbar-thumb:hover { background-color: var(--fnc-text-2); }

/* \u2500\u2500 Interval picker \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-interval-picker { position: relative; display: flex; align-items: center; min-width: 0; }
.fnc-interval-trigger { gap: 2px; padding: 0 6px; }
.fnc-interval-current { display: none; font-size: 13px; color: var(--fnc-text); }
.fnc-chip:disabled { opacity: 0.35; cursor: default; background: none; }
.fnc-interval-menu {
  width: 208px;
  max-height: min(440px, 70vh);
  overflow-y: auto;
  gap: 0;
}
.fnc-menu-group + .fnc-menu-group { border-top: 1px solid var(--fnc-border); margin-top: 4px; padding-top: 4px; }
.fnc-menu-title { padding: 8px 10px 4px; font-size: 11px; font-weight: 700; color: var(--fnc-text-2); letter-spacing: 0.02em; }
.fnc-menu-row { display: flex; align-items: center; border-radius: var(--fnc-radius); }
.fnc-menu-row:hover { background: var(--fnc-surface); }
.fnc-menu-row .fnc-menu-item { flex: 1; background: none; }
.fnc-menu-row .fnc-menu-item[aria-checked='true'] { color: var(--fnc-accent); font-weight: 700; }
.fnc-menu-item:disabled { opacity: 0.35; cursor: default; }
.fnc-star {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  flex: none;
  color: var(--fnc-text-2);
  opacity: 0;
  transition: opacity 0.12s, color 0.12s;
}
.fnc-menu-row:hover .fnc-star, .fnc-star:focus-visible { opacity: 1; }
.fnc-star:hover { color: #FF9F0A; }
.fnc-menu-row.is-favorite .fnc-star { opacity: 1; color: #FF9F0A; }
@media (hover: none) { .fnc-star { opacity: 0.5; } }
/* A star under the pointer shows lit (filled, in its on color): what a click does. Pointer screens
   only \u2014 on a touch screen hover stays after a tap and would show a star just turned off as on. */
@media (hover: hover) {
  .fnc-star[aria-pressed]:hover svg, .fnc-sr-star:hover svg, .fnc-tool-fav:hover svg { fill: currentColor; }
}

/* \uC9C1\uC811 \uCD94\uAC00: the interval menu's last part \u2014 a number, its unit, \uCD94\uAC00. */
.fnc-interval-remove:hover { color: var(--fnc-down, #f04452); }
.fnc-menu-row.is-favorite .fnc-interval-remove { color: var(--fnc-text-2); }
.fnc-interval-add { display: flex; flex-direction: column; gap: 6px; margin-top: 4px; padding: 2px 6px 6px; border-top: 1px solid var(--fnc-border); }
.fnc-interval-add .fnc-menu-title { padding: 6px 4px 0; }
.fnc-interval-add-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.fnc-interval-add .fnc-input { flex: 0 0 64px; height: 32px; padding: 0 8px; font-size: 13px; }
.fnc-interval-add-go { flex: 1; height: 32px; border-radius: var(--fnc-radius); background: var(--fnc-accent); color: #fff; font-size: 13px; font-weight: 700; }
.fnc-interval-units { order: 3; display: flex; flex: 1 1 100%; flex-wrap: wrap; gap: 4px; }
.fnc-interval-units button { height: 28px; padding: 0 9px; border: 1px solid var(--fnc-border); border-radius: 7px; background: transparent; color: var(--fnc-text-2); font-size: 12px; cursor: pointer; }
.fnc-interval-units button.is-on { border-color: var(--fnc-text); color: var(--fnc-text); font-weight: 700; }

/* Interval buttons keep their width; host content in the toolbar slot shrinks first. */
.fnc-interval-picker { flex: none; }

/* \u2500\u2500 Slots: host-app UI inside the widget (collapse when empty) \u2500\u2500 */
.fnc-slot:empty { display: none; }
.fnc-slot-host { display: flex; align-self: stretch; min-width: 0; flex: 0 1 auto; }
/* Buttons next to the gear keep their size (they'd otherwise slide under it on phones). */
.fnc-slot-host-fixed { flex: none; }
.fnc-slot-toolbar { position: relative; display: flex; align-items: center; min-width: 0; padding-left: 9px; margin-left: 4px; }
.fnc-slot-toolbar::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  width: 1px;
  height: 20px;
  margin-top: -10px;
  background: var(--fnc-border);
}
.fnc-slot-below-toolbar, .fnc-slot-footer { flex: none; min-width: 0; }
.fnc-slot-toolbar-end { display: flex; align-items: center; gap: 2px; flex: none; }

/* \u2500\u2500 Drawing bar fold (desktop) \u2500\u2500 */
.fnc-drawbar .fnc-spacer { flex: 1; min-height: 8px; }
.fnc-drawbar[data-collapsed='true'] {
  transform: translateX(-100%);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}
.fnc-drawbar-host[data-fold-ready] > .fnc-drawbar[data-collapsed='true'] { transition: transform 0.24s cubic-bezier(0.22, 0.61, 0.36, 1), opacity 0.2s ease, visibility 0s 0.24s; }
.fnc-drawbar-tab {
  position: absolute;
  top: 50%;
  left: 0;
  margin-top: -28px;
  animation: fnc-tab-in 0.2s ease 0.1s both;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 56px;
  border: 1px solid var(--fnc-border);
  border-left: 0;
  border-radius: 0 8px 8px 0;
  color: var(--fnc-text-2);
  background: var(--fnc-bg);
}
.fnc-drawbar-tab:hover { color: var(--fnc-text); background: var(--fnc-surface); }
@keyframes fnc-tab-in { from { opacity: 0; transform: translateX(-6px); } }
@media (prefers-reduced-motion: reduce) {
  .fnc-drawbar-host[data-fold-ready], .fnc-drawbar-host[data-fold-ready] > .fnc-drawbar, .fnc-drawbar-host[data-fold-ready] > .fnc-drawbar[data-collapsed='true'] { transition: none; }
  .fnc-drawbar-tab { animation: none; }
}

/* \u2500\u2500 Symbol search \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-dialog.fnc-search-dialog { width: min(880px, calc(100% - 32px)); height: min(640px, 100%); max-height: none; }
.fnc-sr-body { display: flex; flex: 1; min-height: 0; }
.fnc-sr-side {
  width: 196px;
  flex: none;
  padding: 8px;
  border-right: 1px solid var(--fnc-border);
  overflow-y: auto;
}
.fnc-sr-side-title { padding: 12px 10px 6px; font-size: 12px; font-weight: 700; color: var(--fnc-text-2); }
.fnc-sr-side-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 36px;
  padding: 0 10px;
  border-radius: var(--fnc-radius);
  font-size: 14px;
  color: var(--fnc-text);
  text-align: left;
}
.fnc-sr-side-item span { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fnc-sr-side-item em { font-style: normal; font-size: 12px; color: var(--fnc-text-2); }
.fnc-sr-side-logo { flex: none; width: 18px; height: 18px; border-radius: 5px; object-fit: cover; background: var(--fnc-surface); }
.fnc-sr-spark-slot { display: inline-flex; flex: none; width: 72px; height: 24px; }
.fnc-sr-more { display: block; width: calc(100% - 16px); margin: 2px 8px 8px; padding: 8px 12px; border-radius: var(--fnc-radius); background: var(--fnc-surface); color: var(--fnc-text-2); font-size: 13px; font-weight: 600; text-align: left; }
.fnc-sr-more:hover { color: var(--fnc-text); }
.fnc-sr-end { height: 1px; }
.fnc-sr-side-item:hover { background: var(--fnc-surface); }
.fnc-sr-side-item[aria-pressed='true'] { background: var(--fnc-surface); font-weight: 700; }
.fnc-chip-token {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex: none;
  height: 28px;
  padding: 0 4px 0 10px;
  border: 1px solid var(--fnc-border);
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
  color: var(--fnc-text);
}
.fnc-chip-token button { display: flex; color: var(--fnc-text-2); }
.fnc-chip-token button:hover { color: var(--fnc-text); }
.fnc-kbd {
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 6px;
  border: 1px solid var(--fnc-border);
  border-radius: 6px;
  font: inherit;
  font-size: 11px;
  font-weight: 600;
  color: var(--fnc-text-2);
  background: var(--fnc-surface);
}
.fnc-sr-star {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  flex: none;
  margin-right: -4px;
  color: var(--fnc-text-2);
  opacity: 0.45;
  border-radius: 6px;
}
.fnc-sr-star:hover { opacity: 1; color: #ff9f0a; }
.fnc-sr-star.is-on { opacity: 1; color: #ff9f0a; }
.fnc-sr-spark { flex: none; }
.fnc-sr-quote { display: flex; flex-direction: column; align-items: flex-end; flex: none; min-width: 84px; line-height: 1.25; font-variant-numeric: tabular-nums; }
.fnc-sr-quote b { font-size: 14px; font-weight: 700; }
.fnc-sr-quote span { font-size: 12px; font-weight: 600; }
.fnc-search mark { background: none; color: var(--fnc-accent); font-weight: 700; }
.fnc-tabs {
  display: flex;
  gap: 4px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--fnc-border);
  overflow-x: auto;
  scrollbar-width: none;
  flex: none;
}
.fnc-tabs::-webkit-scrollbar { display: none; }
.fnc-tab {
  height: 32px;
  padding: 0 12px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  color: var(--fnc-text-2);
  white-space: nowrap;
  flex: none;
}
.fnc-tab:hover { color: var(--fnc-text); }
.fnc-tab[aria-selected='true'] { background: var(--fnc-text); color: var(--fnc-bg); }
.fnc-sr-list { flex: 1; min-height: 0; overflow-y: auto; padding: 4px 8px 8px; }
.fnc-sr-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 8px 6px;
  font-size: 12px;
  font-weight: 700;
  color: var(--fnc-text-2);
}
.fnc-link { font-size: 12px; color: var(--fnc-text-2); }
.fnc-link:hover { color: var(--fnc-text); text-decoration: underline; }
.fnc-sr-row {
  width: 100%;
  text-align: left;
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 56px;
  padding: 8px;
  border-radius: 12px;
  cursor: pointer;
}
.fnc-sr-row[aria-selected='true'] { background: var(--fnc-surface); }
.fnc-sr-main { display: flex; flex-direction: column; min-width: 0; flex: 1; }
.fnc-sr-name { font-size: 15px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fnc-sr-meta { font-size: 12px; color: var(--fnc-text-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fnc-sr-name mark, .fnc-sr-meta mark { background: none; color: var(--fnc-accent); font-weight: 700; }
.fnc-sr-current { margin-left: 6px; font-size: 11px; font-weight: 700; color: var(--fnc-accent); }
.fnc-sr-skeleton {
  height: 48px;
  margin: 8px;
  border-radius: 12px;
  background: linear-gradient(90deg, var(--fnc-surface) 0%, var(--fnc-bg) 50%, var(--fnc-surface) 100%);
  background-size: 200% 100%;
  animation: fnc-shimmer 1.2s ease-in-out infinite;
}
@keyframes fnc-shimmer { from { background-position: 100% 0; } to { background-position: -100% 0; } }
.fnc-sr-footer {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 10px 16px;
  border-top: 1px solid var(--fnc-border);
  font-size: 12px;
  color: var(--fnc-text-2);
  flex: none;
}

/* Tooltip (data-tip). Hosts can restyle it with --fnc-tip-bg / --fnc-tip-text. */
.fnc-tip {
  position: fixed;
  z-index: 2147483001;
  max-width: 240px;
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--fnc-tip-bg, #24242b);
  color: var(--fnc-tip-text, #f2f2f4);
  font-family: var(--fnc-font);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  /* A short label stays on one line; a longer hint wraps inside the bubble (Korean at spaces). */
  width: max-content;
  white-space: normal;
  word-break: keep-all;
  overflow-wrap: anywhere;
  box-shadow: 0 6px 20px rgb(0 0 0 / 0.28);
  pointer-events: none;
  opacity: 0;
  visibility: hidden;
  transition: opacity 120ms cubic-bezier(0.4, 0, 1, 1), transform 120ms cubic-bezier(0.4, 0, 1, 1), visibility 0s 120ms;
}
.fnc-tip[data-side='bottom'] { transform: translateY(-4px); }
.fnc-tip[data-side='top'] { transform: translateY(4px); }
.fnc-tip.is-on {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition: opacity 180ms cubic-bezier(0.16, 1, 0.3, 1), transform 180ms cubic-bezier(0.16, 1, 0.3, 1), visibility 0s;
}
@media (prefers-reduced-motion: reduce) { .fnc-tip, .fnc-tip.is-on { transform: none; } }
@media (hover: none) { .fnc-tip { display: none; } }

.fnc-tools { display: flex; align-items: center; gap: 4px; flex: none; }
/* Right-hand menus open toward the left so they stay on screen. */
.fnc-tools .fnc-menu { left: auto; right: 0; }
.fnc-kbd-btn { cursor: pointer; }
.fnc-kbd-btn:hover, .fnc-sr-foot-btn:hover { color: var(--fnc-text); }
.fnc-sr-foot-btn { display: inline-flex; align-items: center; gap: 4px; font-size: inherit; color: inherit; cursor: pointer; }

.fnc-up { color: var(--fnc-up); }
.fnc-down { color: var(--fnc-down); }
.fnc-flat { color: var(--fnc-text); }
.fnc-spinner {
  width: 12px;
  height: 12px;
  border: 2px solid var(--fnc-border);
  border-top-color: var(--fnc-text-2);
  border-radius: 50%;
  animation: fnc-spin 0.8s linear infinite;
}
@keyframes fnc-spin { to { transform: rotate(360deg); } }

.fnc-attribution {
  position: absolute;
  left: 10px;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 10px 0 4px;
  border-radius: 14px;
  color: var(--fnc-text);
  font-weight: 800;
  font-size: 13px;
  letter-spacing: -0.3px;
  text-decoration: none;
  pointer-events: auto;
  opacity: 0.85;
  transition: opacity 0.15s, background 0.15s;
}
.fnc-attribution:hover { opacity: 1; background: var(--fnc-bg); box-shadow: 0 0 0 1px var(--fnc-border); }
.fnc-attribution svg { flex: none; }
.fnc-attribution span { max-width: 0; overflow: hidden; transition: max-width 0.2s; }
.fnc-attribution:hover span, .fnc-attribution:focus-visible span { max-width: 80px; }

.fnc-nav {
  position: absolute;
  display: flex;
  gap: 4px;
  padding: 4px;
  transform: translateX(-50%);
  border-radius: calc(var(--fnc-radius) + 4px);
  background: var(--fnc-bg);
  box-shadow: 0 2px 12px rgb(0 0 0 / 0.12), 0 0 0 1px var(--fnc-border);
  opacity: 0;
  transition: opacity 0.15s;
}
/* Shown while the mouse is near the chart's bottom (overlay.tsx): unseen, they don't take clicks either. */
.fnc-nav.is-near, .fnc-nav:focus-within { opacity: 1; }
.fnc-nav:not(.is-near):not(:focus-within):not(.fnc-nav-locked) .fnc-btn { pointer-events: none; }
.fnc-nav .fnc-btn { width: 32px; height: 32px; }
.fnc-nav .fnc-sep { align-self: center; height: 18px; margin: 0 1px; }
.fnc-realtime {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--fnc-bg);
  color: var(--fnc-text);
  box-shadow: 0 2px 12px rgb(0 0 0 / 0.12), 0 0 0 1px var(--fnc-border);
}
@media (hover: none) {
  .fnc-nav { display: none; }
}
/* \uCC28\uD2B8 \uC124\uC815: an app switch's line under its label. */
.fnc-toggle-hint { display: block; margin-top: 2px; font-size: 12px; color: var(--fnc-text-2); }

/* A setting in a menu (\uBD80\uB4DC\uB7EC\uC6B4 \uC2A4\uD06C\uB864\xB7\uD655\uB300): the check at the end. */
.fnc-menu-check svg { margin-left: auto; color: var(--fnc-accent); }
/* The row's own glyph stays neutral; only the check mark is in the accent. */
.fnc-menu-check .fnc-menu-icon svg { margin-left: 0; color: var(--fnc-text-2); }

/* \uB0A0\uC9DC\uB85C \uC774\uB3D9: a date typed or picked on a month calendar. */
.fnc-goto-dialog { width: min(320px, calc(100% - 32px)); }
.fnc-goto-body { display: flex; flex-direction: column; gap: 10px; padding: 4px 16px 16px; }
/* flex: none \u2014 the base .fnc-input grows (flex: 1), which in this column squeezed it to its text height. */
.fnc-goto-dialog .fnc-goto-input { flex: none; height: 42px; padding: 0 12px; font-size: 16px; font-variant-numeric: tabular-nums; letter-spacing: 0.02em; }
.fnc-goto-input[aria-invalid="true"] { box-shadow: 0 0 0 1px var(--fnc-down, #f04452); }
.fnc-cal-head { display: flex; align-items: center; gap: 2px; }
.fnc-cal-head b { flex: 1; text-align: center; font-size: 14px; }
.fnc-cal-head .fnc-btn { width: 30px; height: 30px; font-size: 16px; }
.fnc-cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; margin-top: 4px; }
.fnc-cal-wd { padding: 4px 0; text-align: center; font-size: 11px; color: var(--fnc-text-2); }
.fnc-cal-day { height: 34px; border-radius: var(--fnc-radius); font-size: 13px; font-variant-numeric: tabular-nums; color: var(--fnc-text); }
.fnc-cal-day:hover:not(:disabled) { background: var(--fnc-surface); }
.fnc-cal-day.is-today { box-shadow: inset 0 0 0 1px var(--fnc-border); }
.fnc-cal-day.is-on { background: var(--fnc-accent); color: #fff; font-weight: 700; }
.fnc-cal-day:disabled { opacity: 0.3; cursor: default; }
.fnc-goto-actions { display: flex; gap: 8px; }
/* \uB9AC\uD50C\uB808\uC774 \uB0A0\uC9DC (replay-range.ts): designbookmark's date range in the chart's own colors and radius. */
.fnc-rd-dialog { width: min(340px, calc(100% - 32px)); padding: 16px 14px 14px; }
/* A card on phones too (other dialogs fill the screen there): it's small, and the chart stays behind it. */
.fnc-root .fnc-dialog.fnc-rd-dialog { align-self: center; height: auto; max-height: none; width: min(360px, calc(100% - 24px)); border-radius: 16px; }
.fnc-rd { position: relative; user-select: none; -webkit-user-select: none; }
.fnc-rd-head { display: flex; align-items: center; justify-content: space-between; height: 32px; padding: 0 2px 0 6px; }
.fnc-rd-title { font-size: 16px; font-weight: 700; letter-spacing: -0.01em; color: var(--fnc-text); }
.fnc-rd-nav { display: flex; gap: 4px; }
.fnc-rd-arrow { width: 30px; height: 30px; border: 0; border-radius: 50%; background: var(--fnc-surface); color: var(--fnc-text); display: grid; place-items: center; cursor: pointer; transition: background-color .15s, opacity .2s; }
.fnc-rd-arrow:hover:not(:disabled) { background: color-mix(in srgb, var(--fnc-text) 12%, transparent); }
.fnc-rd-arrow:disabled { opacity: .3; cursor: default; }
.fnc-rd-arrow svg { width: 17px; height: 17px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.fnc-rd-arrow:focus-visible { outline: 2px solid var(--fnc-text-2); outline-offset: 2px; }
.fnc-rd-week { display: grid; grid-template-columns: repeat(7, 1fr); margin-top: 12px; height: 20px; font-size: 11.5px; font-weight: 500; color: var(--fnc-text-2); text-align: center; }
.fnc-rd-view { position: relative; margin-top: 4px; overflow: hidden; touch-action: none; will-change: height; }
.fnc-rd-month { position: absolute; left: 0; top: 0; width: 100%; will-change: transform, opacity; }
.fnc-rd-layer { position: absolute; inset: 0; pointer-events: none; }
.fnc-rd-band { position: absolute; left: 0; top: 0; height: 36px; background: color-mix(in srgb, var(--fnc-accent) 16%, transparent); opacity: 0; will-change: transform, width, opacity; }
.fnc-rd-dot { position: absolute; left: 0; top: 0; width: 36px; height: 36px; margin: -18px 0 0 -18px; border-radius: 50%; background: var(--fnc-accent); color: #fff; display: grid; place-items: center; font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; visibility: hidden; will-change: transform, clip-path; }
.fnc-rd-dot.is-today::after { content: ''; position: absolute; left: 50%; bottom: 3px; width: 4px; height: 4px; margin-left: -2px; border-radius: 50%; background: #fff; }
.fnc-rd-day { position: absolute; left: 0; top: 0; height: 40px; display: grid; place-items: center; cursor: pointer; font-size: 13px; font-weight: 500; color: var(--fnc-text-2); font-variant-numeric: tabular-nums; will-change: transform; transition: color var(--fnc-rd-fade, .19s) cubic-bezier(.55, .055, .675, .19); }
.fnc-rd-day.is-in { color: var(--fnc-text); transition-timing-function: cubic-bezier(.215, .61, .355, 1); }
.fnc-rd-day.is-future { opacity: .35; cursor: default; }
.fnc-rd-day.is-today::after { content: ''; position: absolute; left: 50%; bottom: 5px; width: 4px; height: 4px; margin-left: -2px; border-radius: 50%; background: var(--fnc-text-2); }
.fnc-rd-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 10px; height: 32px; padding: 0 2px 0 6px; }
.fnc-rd-sum { min-width: 0; font-size: 13px; font-weight: 500; color: var(--fnc-text-2); }
.fnc-rd-chip { flex: none; height: 26px; padding: 0 11px; border-radius: 999px; background: color-mix(in srgb, var(--fnc-accent) 14%, transparent); color: var(--fnc-accent); display: grid; place-items: center; font-size: 12px; font-weight: 700; opacity: 0; will-change: transform, opacity; }
.fnc-rd-roll { display: inline-grid; overflow: hidden; }
.fnc-rd-roll span { grid-area: 1 / 1; white-space: nowrap; will-change: transform, opacity, filter; }
.fnc-rd-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.fnc-rd-actions { display: flex; gap: 8px; margin-top: 12px; }
.fnc-rd-dialog .fnc-rd-cancel { flex: none; width: auto; white-space: nowrap; height: 38px; padding: 0 16px; border-radius: var(--fnc-radius); background: var(--fnc-surface); font-weight: 600; }
.fnc-rd-dialog .fnc-rd-go { flex: 1; width: auto; height: 38px; border-radius: var(--fnc-radius); background: var(--fnc-accent); color: #fff; font-weight: 700; }
.fnc-rd-dialog .fnc-rd-go:disabled { opacity: .4; cursor: default; }
.fnc-goto-dialog .fnc-goto-today { flex: none; width: auto; white-space: nowrap; height: 36px; padding: 0 16px; border-radius: var(--fnc-radius); background: var(--fnc-surface); font-weight: 600; }
.fnc-goto-dialog .fnc-goto-go { flex: 1; height: 36px; }

/* The + on the price axis at the crosshair price, and its menu (a phone's: larger, on a long-press crosshair). */
.fnc-axis-plus { position: absolute; z-index: 25; }
/* As tall as the price label beside it (20px, BADGE_HEIGHT), its ring inside: 20px is what shows. */
.fnc-axis-plus-btn { display: flex; align-items: center; justify-content: center; width: 20px; height: 20px; border-radius: 4px; background: var(--fnc-bg); color: var(--fnc-text-2); box-shadow: inset 0 0 0 1px var(--fnc-border); }
.fnc-axis-plus-btn:hover, .fnc-axis-plus-btn[aria-expanded="true"] { color: var(--fnc-text); background: var(--fnc-surface); }
.fnc-axis-plus-menu { position: absolute; top: 24px; left: auto; right: 0; min-width: 200px; white-space: nowrap; }
@media (hover: none) {
  .fnc-axis-plus:not(.is-touch) { display: none; }
}
/* Touch: drawn as small as with a mouse (32px sat too big beside the axis); the finger gets 44px tall, 38px wide \u2014 not over the axis. */
.fnc-axis-plus.is-touch .fnc-axis-plus-btn { position: relative; color: var(--fnc-text); }
.fnc-axis-plus.is-touch .fnc-axis-plus-btn::after { content: ''; position: absolute; inset: -12px -4px -12px -14px; }
.fnc-axis-plus.is-touch .fnc-menu-item { min-height: 44px; font-size: 13px; }
.fnc-selbar-action.is-text { width: auto; padding: 0 8px; font-size: 12px; font-weight: 600; }
.fnc-selbar-action.is-on { color: var(--fnc-accent); }
/* \uC0AD\uC81C turns red and \uC54C\uB9BC yellow under the mouse. */
.fnc-selbar .fnc-selbar-delete:hover { background: color-mix(in srgb, var(--fnc-danger, #F04452) 14%, transparent); color: var(--fnc-danger, #F04452); }
.fnc-selbar .fnc-selbar-action.is-alert:hover { background: color-mix(in srgb, #FFB400 20%, transparent); color: #D99A00; }
.fnc-selbar-action.is-on svg path:first-child { fill: currentColor; }
.fnc-axis-plus-menu .fnc-menu-item { color: var(--fnc-text); font-size: 13px; font-weight: 500; }
/* A menu row's glyph: one 18px column, so every label starts at the same x. */
.fnc-menu-icon { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 18px; height: 18px; color: var(--fnc-text-2); }
.fnc-menu-icon svg { width: 16px; height: 16px; }

/* \uAE30\uAC04 \xB7 \uB0A0\uC9DC\uB85C \uC774\uB3D9: a row under the chart. */
.fnc-rangebar-host { flex: none; border-top: 1px solid var(--fnc-border); }
.fnc-rangebar-host:empty { display: none; }
.fnc-ranges { position: relative; display: flex; align-items: center; gap: 2px; height: 32px; padding: 0 6px; }
.fnc-ranges-scroll { display: flex; align-items: center; gap: 2px; min-width: 0; overflow-x: auto; scrollbar-width: none; }
.fnc-ranges-scroll::-webkit-scrollbar { display: none; }
.fnc-range-sep { flex: none; width: 1px; height: 16px; margin: 0 4px; background: var(--fnc-border); }
.fnc-range { flex: none; height: 26px; padding: 0 8px; border-radius: var(--fnc-radius); color: var(--fnc-text-2); font-size: 12px; font-weight: 600; white-space: nowrap; }
.fnc-range:hover:not(:disabled) { background: var(--fnc-surface); color: var(--fnc-text); }
.fnc-range:disabled { opacity: 0.35; cursor: default; }
.fnc-range-date { display: flex; align-items: center; padding: 0 6px; }
.fnc-goto {
  position: absolute;
  z-index: 30;
  bottom: calc(100% + 6px);
  left: 6px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px;
  border-radius: calc(var(--fnc-radius) + 4px);
  background: var(--fnc-bg);
  box-shadow: 0 6px 20px rgb(0 0 0 / 0.2), 0 0 0 1px var(--fnc-border);
  white-space: nowrap;
  font-size: 12px;
  color: var(--fnc-text-2);
}
.fnc-goto .fnc-input { height: 32px; font-size: 13px; color-scheme: light dark; }
.fnc-goto-go { height: 32px; padding: 0 12px; border-radius: var(--fnc-radius); background: var(--fnc-accent); color: #fff; font-weight: 700; }


/* \u2500\u2500 Symbol search \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-backdrop {
  position: absolute;
  inset: 0;
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 24px 16px;
  background: rgb(0 0 0 / 0.32);
}
.fnc-dialog {
  display: flex;
  flex-direction: column;
  width: min(480px, calc(100% - 32px));
  max-height: min(560px, 100%);
  border-radius: 16px;
  background: var(--fnc-bg);
  box-shadow: 0 12px 40px rgb(0 0 0 / 0.2);
  overflow: hidden;
}
.fnc-search {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 56px;
  padding: 0 8px 0 16px;
  border-bottom: 1px solid var(--fnc-border);
  color: var(--fnc-text-2);
}
.fnc-search input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--fnc-text);
  font: inherit;
  font-size: 16px;
}
.fnc-search input::placeholder { color: var(--fnc-text-2); }
.fnc-dialog-wide { width: min(600px, calc(100% - 32px)); }
.fnc-dialog form { overflow-y: auto; }
.fnc-section { font-size: 12px; font-weight: 700; color: var(--fnc-text-2); margin-top: 2px; }
.fnc-rows { display: flex; flex-direction: column; gap: 8px; }
.fnc-row { display: flex; align-items: center; gap: 8px; min-height: 40px; }
.fnc-row-label { width: 44px; flex: none; font-size: 13px; color: var(--fnc-text-2); white-space: nowrap; }
.fnc-row-label-wide { width: 88px; }
.fnc-check { width: 18px; height: 18px; flex: none; accent-color: var(--fnc-accent); margin: 0; cursor: pointer; }
/* A row under a checked one (\uBC30\uACBD \xB7 \uD558\uB77D): lines up with the row above's label. */
.fnc-check-space { width: 18px; flex: none; }
.fnc-color {
  width: 32px;
  height: 32px;
  flex: none;
  padding: 0;
  border: 1px solid var(--fnc-border);
  border-radius: var(--fnc-radius);
  background: none;
  cursor: pointer;
}
.fnc-color::-webkit-color-swatch-wrapper { padding: 3px; }
.fnc-color::-webkit-color-swatch { border: 0; border-radius: 4px; }
.fnc-select, .fnc-input {
  height: 40px;
  min-width: 0;
  padding: 0 10px;
  border: 1px solid var(--fnc-border);
  border-radius: var(--fnc-radius);
  background: var(--fnc-bg);
  color: var(--fnc-text);
  font: inherit;
  font-size: 14px;
  outline: none;
}
.fnc-select:focus, .fnc-input:focus { border-color: var(--fnc-accent); }
.fnc-input { flex: 1; font-size: 16px; }
.fnc-input-period { flex: 0 0 72px; text-align: right; }
/* \uAC70\uB798\uB7C9 \uC9C4\uD558\uAE30: a slider and its percent. */
.fnc-opacity { display: flex; flex: 1; align-items: center; gap: 8px; min-width: 0; }
.fnc-opacity input { flex: 1; min-width: 0; margin: 0; accent-color: var(--fnc-accent); cursor: pointer; }
.fnc-opacity output { flex: 0 0 38px; text-align: right; font-size: 13px; font-variant-numeric: tabular-nums; color: var(--fnc-text-2); }
.fnc-select-width { flex: 0 0 72px; }
.fnc-select-source { flex: 1; }
.fnc-select-style { flex: 0 0 76px; }
.fnc-select-kind { flex: 1; min-width: 88px; }
.fnc-settings-tabs { gap: 22px; padding: 8px 16px; }
.fnc-style-row .fnc-row-label-wide { overflow: hidden; text-overflow: ellipsis; }
.fnc-check-row { gap: 10px; min-height: 34px; font-size: 14px; color: var(--fnc-text); cursor: pointer; }
.fnc-hint { margin: 0; font-size: 12px; line-height: 1.5; color: var(--fnc-text-2); }
.fnc-vis .fnc-row { min-height: 40px; }
.fnc-vis-unit { display: flex; align-items: center; gap: 10px; width: 96px; flex: none; font-size: 14px; color: var(--fnc-text); cursor: pointer; }
.fnc-input-num { flex: 0 0 72px; text-align: right; }
.fnc-input-num:disabled { opacity: 0.4; }
.fnc-vis-dash { color: var(--fnc-text-2); }
.fnc-coords-menu, .fnc-visibility-menu { padding: 10px 12px; min-width: 300px; }
.fnc-visibility-menu .fnc-hint { margin-bottom: 6px; max-width: 320px; }
.fnc-visibility-menu .fnc-row { min-height: 34px; }
.fnc-visibility-menu .fnc-input-num { height: 30px; flex-basis: 56px; font-size: 13px; }
.fnc-coords { display: flex; flex-direction: column; gap: 8px; }
.fnc-coord-row { display: flex; align-items: center; gap: 6px; }
.fnc-coord-name { width: 40px; flex: none; font-size: 12px; color: var(--fnc-text-2); }
.fnc-coord-price { flex: 1 1 96px; min-width: 0; height: 32px; font-size: 13px; }
.fnc-coord-time { flex: 1.6 1 150px; min-width: 0; height: 32px; font-size: 13px; }
/* Narrow phones: the time goes under the price (a date-time field needs the width). */
@media (max-width: 400px) {
  .fnc-coord-row { flex-wrap: wrap; row-gap: 4px; }
  .fnc-coord-time { flex: 1 1 100%; margin-left: 46px; }
}
.fnc-btn-on { color: var(--fnc-accent); }
/* \uCC28\uD2B8 \uACE0\uC815: the bar shows just the lock, always (not only on hover). */
.fnc-nav.fnc-nav-locked { opacity: 1; display: flex; }
.fnc-color-field { display: flex; align-items: center; gap: 6px; flex: none; }
.fnc-opacity { width: 64px; accent-color: var(--fnc-accent); }
.fnc-level-values { flex-wrap: wrap; row-gap: 6px; }
.fnc-level-values .fnc-input-num { flex: 0 0 64px; height: 34px; font-size: 14px; }
.fnc-note-menu { padding: 10px 12px; width: 300px; display: flex; flex-direction: column; gap: 8px; }
.fnc-note-menu textarea {
  min-height: 64px;
  padding: 8px 10px;
  border: 1px solid var(--fnc-border);
  border-radius: var(--fnc-radius);
  background: var(--fnc-bg);
  color: var(--fnc-text);
  font: inherit;
  font-size: 14px;
  resize: vertical;
  outline: none;
}
.fnc-note-menu textarea:focus { border-color: var(--fnc-accent); }
.fnc-note-row { display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--fnc-text-2); }
.fnc-note-row .fnc-select { height: 32px; font-size: 13px; flex: 1; }
.fnc-note-toggle { height: 32px; min-width: 36px; padding: 0 8px; border: 1px solid var(--fnc-border); border-radius: 6px; font-size: 13px; color: var(--fnc-text); }
.fnc-note-toggle[aria-pressed='true'] { background: var(--fnc-text); color: var(--fnc-bg); border-color: var(--fnc-text); }
.fnc-form-actions-split .fnc-defaults { position: relative; flex: 1; display: flex; }
.fnc-form-actions-split .fnc-defaults > .fnc-action { flex: 1; }
.fnc-defaults-menu {
  position: absolute;
  left: 0;
  bottom: calc(100% + 6px);
  min-width: 200px;
  display: flex;
  flex-direction: column;
  padding: 6px;
  border: 1px solid var(--fnc-border);
  border-radius: var(--fnc-radius);
  background: var(--fnc-bg);
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.18);
  z-index: 2;
}
.fnc-defaults-menu button { height: 38px; padding: 0 12px; border-radius: 6px; text-align: left; font-size: 14px; color: var(--fnc-text); }
.fnc-defaults-menu button:hover { background: var(--fnc-surface); }
.fnc-defaults-menu .fnc-danger { color: var(--fnc-down, #f04452); }
.fnc-toggle-row { justify-content: space-between; min-height: 36px; cursor: pointer; font-size: 14px; }
.fnc-switch {
  appearance: none;
  -webkit-appearance: none;
  position: relative;
  width: 40px;
  height: 24px;
  flex: none;
  margin: 0;
  border-radius: 12px;
  background: var(--fnc-border);
  cursor: pointer;
  transition: background 0.15s;
}
.fnc-switch::after {
  content: '';
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.2);
  transition: transform 0.15s;
}
.fnc-switch:checked { background: var(--fnc-accent); }
.fnc-switch:checked::after { transform: translateX(16px); }
.fnc-switch:focus-visible { outline: 2px solid var(--fnc-accent); outline-offset: 2px; }
.fnc-add-row {
  height: 40px;
  border: 1px dashed var(--fnc-border);
  border-radius: var(--fnc-radius);
  color: var(--fnc-text-2);
  font-size: 14px;
  font-weight: 600;
}
.fnc-add-row:hover { color: var(--fnc-text); border-color: var(--fnc-text-2); }
.fnc-empty { padding: 32px 16px; text-align: center; color: var(--fnc-text-2); }
.fnc-dialog-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 56px;
  padding: 0 8px 0 20px;
  border-bottom: 1px solid var(--fnc-border);
  font-size: 16px;
}
.fnc-group { padding: 12px 12px 4px; font-size: 12px; font-weight: 600; color: var(--fnc-text-2); }
.fnc-form { display: flex; flex-direction: column; gap: 14px; padding: 20px; }
.fnc-field { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: var(--fnc-text-2); }
.fnc-field input {
  height: 44px;
  padding: 0 14px;
  border: 1px solid var(--fnc-border);
  border-radius: var(--fnc-radius);
  background: var(--fnc-bg);
  color: var(--fnc-text);
  font: inherit;
  font-size: 16px;
  outline: none;
}
.fnc-field input:focus { border-color: var(--fnc-accent); }
/* Actions stay pinned to the bottom of long, scrolling dialogs (indicator / chart settings). */
.fnc-form-actions {
  position: sticky;
  bottom: -20px;
  display: flex;
  gap: 8px;
  margin: 6px -20px -20px;
  padding: 12px 20px 20px;
  border-top: 1px solid var(--fnc-border);
  background: var(--fnc-bg);
}
.fnc-action {
  flex: 1;
  height: 48px;
  border-radius: var(--fnc-radius);
  background: var(--fnc-surface);
  font-size: 15px;
  font-weight: 600;
}
.fnc-action-primary { background: var(--fnc-accent); color: #fff; }
.fnc-action-danger { flex: 0 0 auto; padding: 0 16px; color: var(--fnc-danger, #F04452); background: none; }

/* \u2500\u2500 Narrow widgets (split screens next to side panels): the widget's own width decides, so
   every toolbar button stays reachable. Ctrl/\u2318+Z still undoes when the buttons are hidden. \u2500\u2500 */
.fnc-root { container: fnc / inline-size; }
@container fnc (max-width: 1100px) {
  .fnc-btn-label span { display: none; }
  .fnc-toolbar .fnc-btn-label { padding: 0 6px; }
}
/* A narrower widget (beside a book and an order panel): the pinned intervals stay, as a strip that
   scrolls sideways and gives up room before the buttons do; phones (\u2264 480px) keep only the menu. */
@container fnc (max-width: 940px) {
  .fnc-interval-picker { flex: 0 1 auto; min-width: 88px; }
  .fnc-intervals { flex: 0 1 auto; }
  .fnc-chip { padding: 0 8px; }
  /* The host's toolbar content (market stats) gives up its room first. */
  .fnc-toolbar > .fnc-slot-host:not(.fnc-slot-host-fixed) { flex-shrink: 100; }
}
@container fnc (max-width: 480px) {
  .fnc-intervals { display: none; }
  .fnc-interval-current { display: inline; }
}

/* \u2500\u2500 Narrow phones (\u2264 400px): drop the menu chevrons and separators so every button fits \u2500\u2500 */
@media (max-width: 400px) {
  .fnc-toolbar .fnc-btn-wide > svg:last-child { display: none; }
  .fnc-toolbar .fnc-btn-wide { padding: 0 3px; }
  .fnc-toolbar > .fnc-sep { display: none; }
  .fnc-toolbar > .fnc-spacer { min-width: 0; }
}

/* \u2500\u2500 Multi-chart (split panes) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-grid { display: flex; flex: 1; min-width: 0; min-height: 0; }
.fnc-split { display: flex; min-width: 0; min-height: 0; }
.fnc-split-row { flex-direction: row; }
.fnc-split-col { flex-direction: column; }
.fnc-pane { position: relative; display: flex; min-width: 0; min-height: 0; }
.fnc-pane > .fnc-stage { flex: 1; min-height: 0; }
.fnc-split-on .fnc-pane-active::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--fnc-text-2);
  pointer-events: none;
  z-index: 3;
}
.fnc-splitter { position: relative; flex: none; background: var(--fnc-border); z-index: 4; touch-action: none; }
.fnc-splitter::after { content: ''; position: absolute; }
.fnc-splitter-row { width: 1px; cursor: col-resize; }
.fnc-splitter-row::after { inset: 0 -4px; }
.fnc-splitter-col { height: 1px; cursor: row-resize; }
.fnc-splitter-col::after { inset: -4px 0; }
.fnc-splitter:hover { background: var(--fnc-text-2); }
.fnc-resizing-x, .fnc-resizing-x * { cursor: col-resize !important; user-select: none; }
.fnc-resizing-y, .fnc-resizing-y * { cursor: row-resize !important; user-select: none; }
.fnc-parking { display: none; }
.fnc-pane-max {
  position: absolute;
  top: 6px;
  width: 28px;
  height: 28px;
  opacity: 0;
  background: var(--fnc-bg);
  pointer-events: auto;
  z-index: 2;
}
.fnc-pane-move { cursor: grab; touch-action: none; }
.fnc-moving-pane, .fnc-moving-pane * { cursor: grabbing !important; user-select: none; }
.fnc-pane-moving > .fnc-stage { opacity: 0.45; }
.fnc-pane-drop::before {
  content: '';
  position: absolute;
  inset: 0;
  border: 2px solid var(--fnc-accent);
  background: color-mix(in srgb, var(--fnc-accent) 14%, transparent);
  pointer-events: none;
  z-index: 4;
}
.fnc-pane-ghost {
  position: fixed;
  left: 0;
  top: 0;
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--fnc-accent);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  pointer-events: none;
  z-index: 100;
}
.fnc-stage:hover .fnc-pane-max, .fnc-pane-max:focus-visible, .fnc-pane-max[aria-pressed='true'] { opacity: 1; }
@media (hover: none) { .fnc-pane-max { opacity: 0.7; } }
.fnc-pane-tabs {
  display: flex;
  gap: 4px;
  padding: 4px 8px;
  overflow-x: auto;
  scrollbar-width: none;
  border-bottom: 1px solid var(--fnc-border);
}
.fnc-pane-tab {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: none;
  height: 30px;
  padding: 0 10px 0 6px;
  border-radius: var(--fnc-radius);
  font-size: 13px;
  font-weight: 600;
  color: var(--fnc-text-2);
  white-space: nowrap;
}
.fnc-pane-tab small { font-size: 12px; font-weight: 400; color: var(--fnc-text-2); }
.fnc-pane-tab[aria-selected='true'] { background: var(--fnc-surface); color: var(--fnc-text); }
.fnc-pane-tab-num {
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  border-radius: 5px;
  background: var(--fnc-surface);
  font-size: 11px;
}
.fnc-pane-tab[aria-selected='true'] .fnc-pane-tab-num { background: var(--fnc-text-2); color: var(--fnc-bg); }
.fnc-layout-menu { min-width: 0; gap: 2px; padding: 8px; }
.fnc-layout-row { display: flex; align-items: center; gap: 2px; }
.fnc-layout-count { width: 16px; flex: none; font-size: 12px; color: var(--fnc-text-2); text-align: center; }
.fnc-layout-opt {
  display: grid;
  place-items: center;
  width: 36px;
  height: 32px;
  border-radius: var(--fnc-radius);
  color: var(--fnc-text-2);
}
.fnc-layout-opt:hover { background: var(--fnc-surface); color: var(--fnc-text); }
.fnc-layout-opt[aria-checked='true'] { background: var(--fnc-surface); color: var(--fnc-text); }
.fnc-sync-menu { min-width: 220px; }
.fnc-menu-title { display: flex; flex-direction: column; gap: 2px; padding: 6px 10px 8px; font-size: 13px; font-weight: 600; color: var(--fnc-text); }
.fnc-menu-title small { font-size: 12px; font-weight: 400; color: var(--fnc-text-2); }
.fnc-sync-item { justify-content: space-between; }
.fnc-sync-item[aria-checked='true'] { background: none; color: var(--fnc-text-2); }
.fnc-sync-item:hover { color: var(--fnc-text); }
.fnc-sync-item:hover { background: var(--fnc-surface); }
.fnc-sync-item .fnc-switch { display: inline-block; transform: scale(0.8); transform-origin: right center; }
.fnc-switch[data-on='true'] { background: var(--fnc-text-2); }
.fnc-switch[data-on='true']::after { transform: translateX(16px); }

/* \u2500\u2500 Right-click menu \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-ctx-menu { top: 0; left: 0; z-index: 40; min-width: 220px; pointer-events: auto; }
.fnc-ctx-menu .fnc-menu-item { gap: 10px; color: var(--fnc-text); }
.fnc-ctx-menu .fnc-menu-label { flex: 1; min-width: 0; margin-right: 14px; }
.fnc-menu-check-mark { display: inline-flex; flex: none; color: var(--fnc-accent); }
.fnc-ctx-menu .fnc-menu-item:disabled { color: var(--fnc-text-2); }
.fnc-ctx-menu kbd { font: inherit; font-size: 12px; color: var(--fnc-text-2); }
.fnc-ctx-sep { height: 1px; margin: 4px 6px; background: var(--fnc-border); }

/* \u2500\u2500 \uB3C4\uAD6C menu: chart type, split, compare, replay, axis, screenshot, settings \u2500\u2500 */
.fnc-tools-menu { width: 300px; padding: 8px; gap: 2px; max-height: 72vh; overflow-y: auto; }
.fnc-tools-section { padding: 8px 6px 6px; font-size: 12px; font-weight: 700; color: var(--fnc-text-2); }
.fnc-tools-fold { display: flex; align-items: center; gap: 8px; width: 100%; padding: 8px 6px; border-radius: 6px; text-align: left; cursor: pointer; }
/* The sections read as rows of the menu (as big as the items under them), not as small captions. */
.fnc-tools-section.fnc-tools-fold { height: 36px; padding: 0 10px; font-size: 14px; font-weight: 400; color: var(--fnc-text-2); }
.fnc-tools-fold .fnc-tools-fold-now { font-size: 13px; font-weight: 400; }
.fnc-tools-fold:hover { background: var(--fnc-surface); color: var(--fnc-text); }
.fnc-tools-fold > span:first-child { flex: 1; }
.fnc-tools-fold-now { display: inline-flex; align-items: center; gap: 5px; font-weight: 400; color: var(--fnc-text-2); }
.fnc-tools-fold-now svg { width: 15px; height: 15px; }
.fnc-tools-fold-now { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fnc-tools-fold > svg { width: 14px; height: 14px; transition: transform 0.15s; transform: rotate(-90deg); }
.fnc-tools-fold[aria-expanded="true"] > svg { transform: none; }
.fnc-tools-seg { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; margin: 0 2px 4px; }
.fnc-tools-seg[data-count="5"], .fnc-tools-seg[data-count="8"], .fnc-tools-seg[data-count="13"], .fnc-tools-seg[data-count="14"] { display: grid; grid-auto-flow: row; grid-template-columns: repeat(3, 1fr); gap: 2px; }
.fnc-tools-seg[data-count="8"], .fnc-tools-seg[data-count="13"], .fnc-tools-seg[data-count="14"] { grid-template-columns: repeat(4, 1fr); }
.fnc-tools-seg[data-count="5"] button, .fnc-tools-seg[data-count="8"] button, .fnc-tools-seg[data-count="13"] button, .fnc-tools-seg[data-count="14"] button { flex-direction: column; gap: 2px; height: auto; min-height: 40px; padding: 5px 4px; font-size: 12px; white-space: normal; word-break: keep-all; text-align: center; line-height: 1.25; }
.fnc-tools-seg button { display: inline-flex; align-items: center; justify-content: center; gap: 4px; min-width: 0; padding: 0 6px; }
.fnc-tools-seg svg { width: 16px; height: 16px; flex: none; }
.fnc-template-menu { min-width: 220px; }
.fnc-timelink-seg button { flex: 1; white-space: nowrap; }
.fnc-settings-layouts { padding: 2px 0 6px; }
.fnc-settings-layouts .fnc-layout-opt { width: 40px; height: 32px; }
.fnc-section-info { display: flex; align-items: center; gap: 4px; }
/* \uC801\uC6A9 \uBC94\uC704 (split view), in the dialog's head between its title and \xD7. */
.fnc-settings-dialog .fnc-dialog-head { gap: 12px; }
.fnc-settings-dialog .fnc-dialog-head > b { flex: 1; }
.fnc-scope-seg button { min-width: 0; height: 28px; padding: 0 10px; font-size: 12.5px; }
.fnc-app-select { max-width: 55%; }
.fnc-app-link { flex: none; height: 30px; padding: 0 12px; font-size: 12.5px; }
/* \uC2DC\uC810 \uC5F0\uB3D9's i: a button that opens what each choice does right under the title. */
.fnc-info-btn { border: 0; padding: 0; cursor: pointer; }
.fnc-info-btn[aria-expanded='true'] { color: var(--fnc-text); }
.fnc-help { margin: 0 0 8px; padding: 10px 12px; border-radius: 8px; background: var(--fnc-surface); font-size: 12px; line-height: 1.5; color: var(--fnc-text-2); }
.fnc-help p { margin: 0 0 6px; }
.fnc-help dl { display: grid; grid-template-columns: auto 1fr; gap: 4px 10px; margin: 0; }
.fnc-help dt { font-weight: 600; color: var(--fnc-text); white-space: nowrap; }
.fnc-help dd { margin: 0; }
/* Narrow (a phone): the four choices two by two, so none is cut. */
@container fnc (max-width: 480px) {
  .fnc-seg.fnc-timelink-seg { display: grid; grid-template-columns: 1fr 1fr; }
}
.fnc-levels-menu { min-width: 340px; }
.fnc-level-text { flex: 1; min-width: 0; width: 110px; height: 28px; padding: 0 8px; font-size: 13px; }
.fnc-options-menu { min-width: 280px; max-height: min(70vh, 560px); overflow-y: auto; }
/* \u2699 on a computer: \uC635\uC158 \xB7 \uC88C\uD45C \xB7 \uBCF4\uC784 as tabs over one body. */
.fnc-menu.fnc-settings-pop { width: 340px; padding: 0; }
.fnc-settings-pop .fnc-tabs { position: sticky; top: 0; z-index: 1; padding: 8px 10px; background: var(--fnc-bg); }
.fnc-settings-pop-body { display: flex; flex-direction: column; padding: 6px; }
.fnc-settings-pop-body > .fnc-coords, .fnc-settings-pop-body > .fnc-hint { padding: 4px 6px; }
.fnc-option-row { display: flex; align-items: center; gap: 8px; }
.fnc-option-row input[type='checkbox'] { width: 15px; height: 15px; margin: 0; accent-color: var(--fnc-accent, #3182f6); }
.fnc-option-field { justify-content: space-between; padding: 4px 10px; font-size: 13px; color: var(--fnc-text); }
.fnc-option-field > span:first-child { flex: 1; }
.fnc-option-number { flex: none; width: 90px; height: 28px; padding: 0 8px; font-size: 13px; }
.fnc-option-unit { color: var(--fnc-text-2); font-size: 12px; }
.fnc-option-field .fnc-select { height: 28px; font-size: 13px; }
.fnc-levels-list { max-height: min(55vh, 420px); overflow-y: auto; padding: 2px 0; }
.fnc-level-row { display: flex; align-items: center; gap: 8px; padding: 3px 8px; }
.fnc-level-row input[type='checkbox'] { width: 15px; height: 15px; margin: 0; accent-color: var(--fnc-accent, #3182f6); }
.fnc-level-value { flex: none; width: 84px; height: 28px; padding: 0 8px; font-size: 13px; }
.fnc-level-color { position: relative; flex: none; overflow: hidden; }
.fnc-level-color input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
.fnc-template-row { display: flex; align-items: center; }
.fnc-template-row .fnc-menu-item { flex: 1; min-width: 0; gap: 8px; }
.fnc-template-row .fnc-menu-item span:last-child { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fnc-template-name { width: calc(100% - 8px); margin: 4px; }
.fnc-menu-note { padding: 8px 10px; color: var(--fnc-text-2); font-size: 12px; }
.fnc-menu-sep { height: 1px; margin: 4px 6px; background: var(--fnc-border); }
/* \u22EF on the drawing bar: \uBCF5\uC81C \xB7 \uBCF5\uC0AC \xB7 \uBD99\uC5EC\uB123\uAE30, then \uC21C\uC11C. */
.fnc-more-menu { min-width: 220px; }
.fnc-more-menu .fnc-menu-item kbd { margin-left: auto; font: inherit; font-size: 12px; color: var(--fnc-text-3); }
.fnc-more-title { padding: 6px 10px 2px; font-size: 11px; font-weight: 700; color: var(--fnc-text-2); }
.fnc-tools-layouts { display: flex; flex-direction: column; gap: 2px; padding: 0 2px 4px; }
.fnc-tools-sep { height: 1px; margin: 6px 4px; background: var(--fnc-border); }
.fnc-tools-icon { display: inline-flex; width: 20px; height: 20px; flex: none; }
.fnc-tools-icon svg { width: 100%; height: 100%; }
.fnc-tools-item svg { flex: none; color: var(--fnc-text-2); }
.fnc-tools-item[aria-pressed='true'] { background: var(--fnc-surface); color: var(--fnc-text); }
/* Why an item is off (\uB9AC\uD50C\uB808\uC774 on a renko chart\u2026). */
.fnc-tools-note { margin: -2px 12px 4px 40px; font-size: 11.5px; line-height: 1.4; color: var(--fnc-text-2); white-space: normal; }

/* \u2500\u2500 Drawing tool groups \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-tool-group { position: relative; display: flex; }
.fnc-tool-group[data-open='true'] { z-index: 30; }
/* The list opener: a corner mark on the group's button (a click on it opens the list; a mouse
   resting on the group opens it too). Every tool in the bar lights up on hover the same way.
   Touch screens show a chevron instead (no hover to open with). */
.fnc-drawbar .fnc-btn:hover { background: var(--fnc-surface); }
.fnc-tool-more {
  position: absolute;
  top: 0;
  right: -2px;
  bottom: 0;
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  width: 12px;
  padding: 0 0 2px;
  color: var(--fnc-text-2);
}
.fnc-tool-corner { display: flex; opacity: 0.7; }
.fnc-tool-chevron { display: none; }
.fnc-tool-chevron svg { width: 12px; height: 12px; }
/* A mouse opens a group's list by resting on it (hover-open.ts): no tab or chevron grows out on
   hover \u2014 the corner mark stays (a group; a click on it keeps the list open), the button stays lit
   while its list is open. */
@media (hover: hover) {
  .fnc-tool-group[data-open='true'] > .fnc-btn { background: var(--fnc-surface); }
  .fnc-tool-group:hover .fnc-tool-more,
  .fnc-tool-more[aria-expanded='true'] { color: var(--fnc-text); }
  .fnc-tool-more:focus-visible { outline: 2px solid var(--fnc-accent); outline-offset: 1px; border-radius: 3px; }
}
@media (hover: none) {
  .fnc-tool-more { right: -8px; width: 10px; align-items: center; justify-content: center; padding: 0; }
  .fnc-tool-corner { display: none; }
  .fnc-tool-chevron { display: flex; }
}
.fnc-tool-menu { top: 0; left: calc(100% + 8px); min-width: 200px; max-height: min(640px, calc(100vh - 120px)); overflow-y: auto; }
.fnc-tool-section { padding: 8px 10px 4px; color: var(--fnc-text-2); font-size: 11px; font-weight: 600; }
.fnc-tool-section.is-after { margin-top: 4px; padding-top: 10px; border-top: 1px solid var(--fnc-border); }
.fnc-tool-menu .fnc-menu-item { white-space: nowrap; }
.fnc-tool-menu.is-tiles { min-width: 0; }
.fnc-tool-tiles { display: grid; grid-template-columns: repeat(8, 34px); gap: 2px; padding: 6px; }
.fnc-tool-tiles.is-after { border-top: 1px solid var(--fnc-border); }
.fnc-tool-tile { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 7px; cursor: pointer; }
.fnc-tool-tile:hover { background: var(--fnc-surface); }
.fnc-tool-tile[aria-checked='true'] { background: var(--fnc-surface); box-shadow: inset 0 0 0 1.5px var(--fnc-accent); }
.fnc-tool-tile svg { width: 24px; height: 24px; }
.fnc-tool-row { position: relative; display: flex; align-items: center; }
/* A finger's tool list (drawing-toolbar ToolSheet): a sheet from the bottom of the screen, its top
   a grip to drag it down; tap outside to close. */
.fnc-sheet-backdrop { position: absolute; inset: 0; display: flex; align-items: flex-end; background: rgb(0 0 0 / 0); transition: background 0.18s; }
.fnc-sheet-backdrop.is-shown { background: rgb(0 0 0 / 0.32); }
.fnc-sheet {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-height: min(70dvh, 560px);
  padding-bottom: env(safe-area-inset-bottom);
  border-radius: 16px 16px 0 0;
  background: var(--fnc-bg);
  box-shadow: 0 -8px 28px rgb(0 0 0 / 0.18);
  transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.fnc-sheet-grip { flex: none; display: flex; align-items: center; justify-content: center; height: 30px; touch-action: none; cursor: grab; }
.fnc-sheet-grip span { width: 40px; height: 5px; border-radius: 3px; background: var(--fnc-border); }
.fnc-sheet .fnc-sheet-body { min-width: 0; max-height: none; padding: 0 8px 12px; overflow-y: auto; overscroll-behavior: contain; }
.fnc-sheet .fnc-sheet-body .fnc-menu-item { min-height: 44px; font-size: 15px; white-space: normal; }
.fnc-sheet .fnc-sheet-body .fnc-tool-fav { opacity: 1; }
.fnc-sheet .fnc-sheet-body .fnc-tool-tiles { grid-template-columns: repeat(auto-fill, minmax(40px, 1fr)); }
.fnc-sheet .fnc-sheet-body .fnc-tool-tile { width: 100%; height: 44px; }
/* A phone's drawing style sheet (drawing-toolbar StyleSheet): title and \uAE30\uBCF8\uAC12\uC73C\uB85C at the top, sections
   (\uC120 \xB7 \uD14D\uC2A4\uD2B8 \xB7 \uC635\uC158 \xB7 \uB808\uBCA8 \xB7 \uBA54\uBAA8 \xB7 \uC88C\uD45C \xB7 \uBCF4\uC774\uB294 \uC8FC\uAE30 \xB7 \uC21C\uC11C \xB7 \uD15C\uD50C\uB9BF) under it. */
.fnc-sheet.fnc-style-sheet { max-height: min(82dvh, 720px); }
.fnc-sheet .fnc-ss-head { position: relative; display: flex; align-items: center; justify-content: space-between; height: auto; padding: 20px 16px 6px; }
.fnc-ss-head > span { position: absolute; top: 8px; left: 50%; margin-left: -20px; }
.fnc-ss-head h2 { margin: 0; color: var(--fnc-text); font-size: 18px; font-weight: 700; }
.fnc-ss-reset { padding: 6px 4px; border: 0; background: none; color: var(--fnc-text-2); font: inherit; font-size: 14px; cursor: pointer; }
.fnc-ss-body { flex: 1; min-height: 0; padding: 0 16px 16px; overflow-y: auto; overscroll-behavior: contain; }
.fnc-ss-section { padding: 8px 0; border-top: 1px solid var(--fnc-border); }
.fnc-ss-section:first-child { border-top: 0; }
.fnc-ss-section h3 { margin: 6px 0 6px; color: var(--fnc-text-2); font-size: 13px; font-weight: 600; }
.fnc-ss-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 46px; color: var(--fnc-text); font-size: 15px; }
.fnc-sheet .fnc-ss-color { width: 32px; height: 32px; border-radius: 50%; }
.fnc-ss-seg { display: inline-flex; gap: 4px; padding: 3px; border-radius: 10px; background: var(--fnc-surface); }
.fnc-ss-seg button { display: grid; place-items: center; width: 46px; height: 32px; border-radius: 8px; color: var(--fnc-text-2); }
.fnc-ss-seg button[aria-checked='true'] { background: var(--fnc-bg); color: var(--fnc-text); box-shadow: 0 0 0 1px var(--fnc-border); }
.fnc-ss-step { display: inline-flex; align-items: center; gap: 2px; padding: 3px; border-radius: 999px; background: var(--fnc-surface); }
.fnc-ss-step button { width: 38px; height: 32px; border-radius: 999px; color: var(--fnc-text); font-size: 18px; }
.fnc-ss-step button:disabled { opacity: 0.35; }
.fnc-ss-step b { min-width: 30px; text-align: center; font-variant-numeric: tabular-nums; }
.fnc-ss-text { box-sizing: border-box; width: 100%; height: 42px; font-size: 15px; }
.fnc-ss-body .fnc-menu-item { min-height: 44px; font-size: 15px; }
.fnc-ss-body .fnc-levels-list { max-height: none; }
/* A list over the bar that's taller than the room scrolls, but shows no scroll bar. */
.fnc-selbar-pop { scrollbar-width: none; }
.fnc-selbar-pop::-webkit-scrollbar { display: none; }
.fnc-selbar-pop.fnc-note-menu { width: auto; }
.fnc-line-pop { padding: 6px 14px; }
.fnc-line-pop .fnc-ss-seg button { width: 42px; }
.fnc-line-pop { width: max-content; }
.fnc-line-pop .fnc-ss-row > span { white-space: nowrap; }
/* On a computer: the same two rows, mouse-sized. */
.fnc-line-pop-compact { padding: 4px 10px; }
.fnc-line-pop-compact .fnc-ss-row { min-height: 36px; gap: 16px; color: var(--fnc-text-2); font-size: 12px; }
.fnc-line-pop-compact .fnc-ss-seg button { width: 34px; height: 26px; cursor: pointer; }
.fnc-line-pop-compact .fnc-ss-seg button:hover { color: var(--fnc-text); }
.fnc-note-menu .fnc-ss-row { display: flex; align-items: center; justify-content: space-between; font-size: 13px; color: var(--fnc-text-2); }
.fnc-tool-row .fnc-menu-item { flex: 1; padding-right: 36px; }
.fnc-tool-fav { position: absolute; right: 6px; display: grid; place-items: center; width: 26px; height: 26px; border-radius: 6px; color: var(--fnc-text-2); opacity: 0; cursor: pointer; }
.fnc-tool-row:hover .fnc-tool-fav, .fnc-tool-fav:focus-visible, .fnc-tool-fav[aria-pressed='true'] { opacity: 1; }
.fnc-tool-fav[aria-pressed='true'] { color: var(--fnc-text); }
.fnc-tool-fav:hover { background: var(--fnc-surface); color: var(--fnc-text); }
@media (hover: none) { .fnc-tool-fav { opacity: 1; } }
/* \uC990\uACA8\uCC3E\uAE30: the drawing bar's star, its list, and the floating bar. */
.fnc-fav-empty { margin: 0; padding: 2px 12px 10px; max-width: 260px; color: var(--fnc-text-2); font-size: 12px; line-height: 1.5; white-space: normal; }
.fnc-favbar {
  position: absolute;
  z-index: 6;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: calc(var(--fnc-radius) + 4px);
  background: var(--fnc-bg);
  box-shadow: 0 2px 12px rgb(0 0 0 / 0.12), 0 0 0 1px var(--fnc-border);
  pointer-events: auto;
}
.fnc-favbar .fnc-btn { width: 32px; height: 32px; }
.fnc-favbar .fnc-favbar-grip { width: 18px; color: var(--fnc-text-3); cursor: grab; touch-action: none; }
.fnc-favbar .fnc-favbar-grip:active { cursor: grabbing; }
.fnc-favbar .fnc-favbar-hide { width: 22px; color: var(--fnc-text-3); }
.fnc-favbar .fnc-favbar-hide:hover { color: var(--fnc-text); }
/* Phones draw from their own sheet (the pencil): no floating bar over a small chart. */
@media (max-width: 640px), (max-height: 500px) and (pointer: coarse) { .fnc-favbar { display: none; } }
.fnc-selbar-font { min-width: 32px; font-size: 12px; font-weight: 700; font-variant-numeric: tabular-nums; }
.fnc-tool-letter { font-size: 13px; font-weight: 700; }
.fnc-svg-icon { display: inline-flex; }
.fnc-svg-icon svg { width: 20px; height: 20px; }

/* \u2500\u2500 Segmented control (price scale, replay speed) \u2500\u2500\u2500\u2500 */
.fnc-seg { display: inline-flex; gap: 2px; padding: 2px; border-radius: calc(var(--fnc-radius) + 2px); background: var(--fnc-surface); }
.fnc-seg button {
  min-width: 56px;
  height: 30px;
  padding: 0 12px;
  border-radius: var(--fnc-radius);
  font-size: 13px;
  color: var(--fnc-text-2);
}
.fnc-seg button[aria-checked='true'] { background: var(--fnc-bg); color: var(--fnc-text); font-weight: 700; box-shadow: 0 1px 3px rgb(0 0 0 / 0.12); }
.fnc-seg-sm button { min-width: 36px; height: 26px; padding: 0 6px; font-size: 12px; }

/* \u2500\u2500 \uCC28\uD2B8 \uC124\uC815: tabs and settings on the left, a live demo chart on the right (on top on a phone) \u2500\u2500 */
/* The settings dialog's own layer over the page (above a fullscreen chart too). */
.fnc-root.fnc-layer { position: fixed; inset: 0; z-index: 2147483001; width: auto; height: auto; background: transparent; overflow: visible; }
.fnc-dialog.fnc-settings-dialog { width: min(940px, calc(100% - 32px)); height: min(660px, 100%); max-height: none; }
.fnc-settings-body { display: flex; flex: 1; min-height: 0; }
.fnc-settings-side { display: flex; flex-direction: column; flex: 1 1 0; min-width: 0; border-right: 1px solid var(--fnc-border); }
/* Tabs as words with a line under the chosen one (nothing reaches past the words): the row has
   the form's side padding, so the first word starts where the sections' titles (\uD14C\uB9C8, \uCC28\uD2B8\u2026) do. */
.fnc-settings-side .fnc-settings-tabs { flex: none; gap: 22px; padding: 0 20px; }
.fnc-settings-tabs .fnc-tab { display: inline-flex; align-items: center; flex: none; height: 46px; padding: 0; border-radius: 0; font-size: 14px; }
.fnc-settings-tabs .fnc-tab[aria-selected='true'] { background: none; color: var(--fnc-text); box-shadow: inset 0 -2px 0 var(--fnc-text); }
/* Settings rows packed like a list; section titles (\uD14C\uB9C8, \uCC28\uD2B8, \uCE94\uB4E4\u2026) in the text color, set apart. */
.fnc-root .fnc-dialog form.fnc-settings-form { gap: 2px; }
.fnc-settings-form .fnc-section { margin: 14px 0 4px; color: var(--fnc-text); font-size: 13px; font-weight: 700; }
.fnc-settings-form .fnc-section:first-child { margin-top: 0; }
.fnc-settings-form .fnc-toggle-row { min-height: 40px; }
.fnc-settings-form .fnc-themes, .fnc-settings-form .fnc-settings-seg { margin-bottom: 4px; }
/* A choice bar right under its title: as far from it as a switch row's text is (a row has its own air). */
.fnc-settings-form .fnc-section + .fnc-settings-seg, .fnc-settings-form .fnc-help + .fnc-settings-seg { margin-top: 6px; }
/* Color rows: the name, then (when changed) back-to-theme, then the square. */
.fnc-color-row { gap: 8px; min-height: 40px; }
.fnc-color-reset { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 8px; color: var(--fnc-text-2); }
.fnc-color-reset:hover { background: var(--fnc-surface); color: var(--fnc-text); }
.fnc-color-reset svg { width: 16px; height: 16px; }
.fnc-swatch-pick { position: relative; display: inline-flex; flex: none; width: 26px; height: 26px; border-radius: 7px; overflow: hidden; cursor: pointer; box-shadow: inset 0 0 0 1px var(--fnc-border); }
.fnc-swatch-pick > span { position: absolute; inset: 3px; border-radius: 5px; box-shadow: inset 0 0 0 1px rgb(127 127 127 / 0.25); }
.fnc-swatch-pick.is-see-through { background: repeating-conic-gradient(#8885 0% 25%, transparent 0% 50%) 50% / 8px 8px; }
.fnc-swatch-pick.is-see-through > span { opacity: var(--fnc-see-through, 0.35); }
.fnc-swatch-pick input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; border: 0; padding: 0; }
.fnc-swatch-pick:focus-within { outline: 2px solid var(--fnc-accent); outline-offset: 2px; }
.fnc-settings-select {
  height: 32px;
  padding: 0 28px 0 12px;
  border: 0;
  border-radius: 8px;
  background: var(--fnc-surface) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M3 4.5l3 3 3-3' fill='none' stroke='%23888' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") no-repeat right 10px center;
  color: var(--fnc-text);
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  appearance: none;
  cursor: pointer;
}
.fnc-root .fnc-dialog form.fnc-settings-form { flex: 1; min-height: 0; overflow-y: auto; }
.fnc-settings-preview { display: flex; flex-direction: column; gap: 8px; flex: 1.2 1 0; min-width: 0; padding: 20px; }
.fnc-settings-preview-chart { position: relative; flex: 1; min-height: 160px; border: 1px solid var(--fnc-border); border-radius: 12px; overflow: hidden; }
/* A phone on its side (short, touch): the whole screen, the settings and the preview side by side. */
@media (max-height: 500px) and (pointer: coarse) {
  .fnc-backdrop:has(> .fnc-settings-dialog) { padding: 0; align-items: stretch; }
  .fnc-dialog.fnc-settings-dialog { width: 100%; height: 100%; border-radius: 0; }
  .fnc-settings-dialog .fnc-dialog-head { height: 44px; }
  .fnc-settings-side .fnc-settings-tabs { gap: 18px; padding: 0 16px; }
  .fnc-settings-tabs .fnc-tab { height: 38px; }
  .fnc-settings-preview { padding: 8px 12px; }
  .fnc-settings-preview .fnc-section, .fnc-settings-preview .fnc-toggle-hint { display: none; }
  .fnc-settings-preview-chart .fnc-ranges { display: none; }
  .fnc-form-actions.fnc-settings-actions { padding: 6px 16px; }
}
/* The preview is the real widget without its toolbar (and drawing bar, off by option). */
.fnc-settings-preview-chart > .fnc-root { position: absolute; inset: 0; }
.fnc-settings-preview-chart .fnc-toolbar { display: none; }
.fnc-form-actions.fnc-settings-actions { position: static; flex: none; margin: 0; padding: 12px 20px; }
.fnc-settings-seg { display: flex; }
.fnc-settings-seg button { flex: 1; min-width: 0; padding: 0 6px; white-space: nowrap; }
.fnc-toggle-label { flex: 1; min-width: 0; }
.fnc-info {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--fnc-surface);
  color: var(--fnc-text-2);
  cursor: help;
}
.fnc-info:focus-visible { outline: 2px solid var(--fnc-accent); outline-offset: 2px; }
.fnc-info-tip {
  position: absolute;
  top: calc(100% + 6px);
  right: -8px;
  z-index: 2;
  width: max-content;
  max-width: 240px;
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--fnc-text);
  color: var(--fnc-bg);
  font-size: 12px;
  font-weight: 400;
  line-height: 1.45;
  text-align: left;
  white-space: normal;
  box-shadow: 0 6px 20px rgb(0 0 0 / 0.18);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.12s;
}
.fnc-info:hover .fnc-info-tip, .fnc-info:focus .fnc-info-tip { opacity: 1; visibility: visible; }
/* Stacked when the widget is narrow (a phone, or one pane of a split screen). */
@container fnc (max-width: 720px) {
  /* The whole screen: the preview and the settings both need the height. */
  .fnc-backdrop:has(> .fnc-settings-dialog) { padding: 0; align-items: stretch; }
  .fnc-dialog.fnc-settings-dialog { width: 100%; height: 100%; border-radius: 0; }
  .fnc-settings-dialog .fnc-dialog-head { height: 48px; }
  .fnc-settings-body { flex-direction: column; }
  .fnc-settings-preview { order: -1; flex: none; padding: 12px 16px 4px; }
  .fnc-settings-preview .fnc-section, .fnc-settings-preview .fnc-toggle-hint { display: none; }
  /* Room for the real widget's legend and a few candles; the settings keep the rest. */
  .fnc-settings-preview-chart { flex: none; height: clamp(170px, 34dvh, 280px); min-height: 0; }
  .fnc-settings-preview-chart .fnc-ranges { display: none; }
  .fnc-settings-side { flex: 1; min-height: 0; border-right: 0; }
  .fnc-settings-side .fnc-settings-tabs { gap: 18px; padding: 0 20px; }
  .fnc-settings-tabs .fnc-tab { height: 42px; }
  .fnc-form-actions.fnc-settings-actions { padding: 8px 16px; }
}

/* \u2500\u2500 Chart themes (settings dialog) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-themes { display: grid; grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); gap: 6px; padding: 2px 0 6px; }
.fnc-theme {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 6px 4px;
  border: 1px solid transparent;
  border-radius: var(--fnc-radius);
  font-size: 12px;
  color: var(--fnc-text-2);
}
.fnc-theme:hover { background: var(--fnc-surface); }
.fnc-theme[aria-checked='true'] { border-color: var(--fnc-text-2); color: var(--fnc-text); font-weight: 700; }
.fnc-theme-swatch { width: 56px; height: 36px; display: block; }

/* \u2500\u2500 Compare legend rows \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-cmp { display: flex; align-items: center; gap: 6px; min-height: 22px; font-size: 12px; color: var(--fnc-text-2); pointer-events: auto; }
.fnc-cmp-dot { width: 8px; height: 8px; border-radius: 50%; flex: none; }
.fnc-cmp-name { color: var(--fnc-text); }
.fnc-cmp b { color: var(--fnc-text); font-weight: 600; font-variant-numeric: tabular-nums; }
.fnc-cmp .fnc-ind-btn { opacity: 0; }
.fnc-cmp:hover .fnc-ind-btn, .fnc-cmp .fnc-ind-btn:focus-visible { opacity: 1; }
@media (hover: none) { .fnc-cmp .fnc-ind-btn { opacity: 1; } }

/* \u2500\u2500 Replay \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-replay {
  position: absolute;
  z-index: 6;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  transform: translateX(-50%);
  border-radius: calc(var(--fnc-radius) + 4px);
  background: var(--fnc-bg);
  box-shadow: 0 2px 12px rgb(0 0 0 / 0.12), 0 0 0 1px var(--fnc-border);
  white-space: nowrap;
  pointer-events: auto;
}
.fnc-replay .fnc-btn { width: 32px; height: 32px; }
.fnc-replay .fnc-sep { height: 20px; margin: 0 2px; }
.fnc-replay-hint { gap: 8px; padding: 4px 4px 4px 12px; font-size: 13px; color: var(--fnc-text); }
.fnc-replay-hint svg { color: var(--fnc-text-2); }
.fnc-replay-note { padding: 0 6px; font-size: 12px; color: var(--fnc-text-2); }
/* \uB0A0\uC9DC \uC120\uD0DD \xB7 \uBB34\uC791\uC704 \uBD09 while picking the start: an icon and a word. */
.fnc-replay .fnc-btn.fnc-replay-word { width: auto; gap: 5px; padding: 0 10px; font-size: 12.5px; font-weight: 600; color: var(--fnc-text); }

/* Indicator picker search (shown when custom indicators make the list long) */
.fnc-ind-search { height: 48px; padding: 0 16px; }
.fnc-ind-search input { font-size: 15px; }

/* Touch: the legend's small buttons and the \xD7s in lists are hard to hit with a finger \u2014 a larger
   invisible area around each (they look the same); the period chips grow a little. */
@media (pointer: coarse) {
  .fnc-ind-btn, .fnc-ind-collapse { position: relative; }
  .fnc-ind-btn::after, .fnc-ind-collapse::after { content: ''; position: absolute; inset: -6px; }
  .fnc-ranges { height: 40px; }
  .fnc-range { height: 32px; }
}

/* \u2500\u2500 Mobile \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
/* A phone turned sideways (short, touch): the tool bar slides in from the pencil instead of
   taking the chart's width all the time. */
@media (max-height: 500px) and (pointer: coarse) {
  .fnc-btn-drawbar { display: flex; }
  .fnc-drawbar-tab, .fnc-drawbar-collapse { display: none; }
  .fnc-drawbar[data-collapsed='true'] { display: flex; opacity: 1; visibility: visible; pointer-events: auto; }
  .fnc-drawbar-host { position: absolute; left: 0; top: 0; bottom: 0; z-index: 5; pointer-events: none; width: auto; transition: none; }
  .fnc-drawbar-host > .fnc-drawbar { position: relative; }
  .fnc-drawbar {
    pointer-events: auto;
    transform: translateX(-100%);
    transition: transform 0.18s ease;
    box-shadow: 4px 0 16px rgb(0 0 0 / 0.08);
  }
  .fnc-drawbar[data-open='true'] { transform: none; }
  .fnc-selbar-menu { position: static; }
  .fnc-selbar-pop {
    left: 0;
    right: 0;
    transform: none;
    min-width: 0;
    /* Ends above the period bar under the chart. */
    max-height: max(120px, calc(100dvh - 210px));
    overflow-y: auto;
    z-index: 30;
  }
  .fnc-levels-list { max-height: none; }
  /* T's note on a phone on its side: a shorter field, so it fits over the chart without scrolling. */
  .fnc-note-menu { gap: 6px; padding: 8px 12px; }
  .fnc-note-menu textarea { min-height: 36px; }
  /* Thin indicator panes: their legend stays on one line (not over the pane below). */
  .fnc-pane-legend .fnc-ind { flex-wrap: nowrap; white-space: nowrap; }
  .fnc-backdrop { padding: 0; align-items: stretch; }
  .fnc-dialog { max-height: none; height: 100%; border-radius: 0; }
  .fnc-dialog-head { height: 44px; }
  .fnc-settings-tabs { padding: 4px 16px; }
  .fnc-form { padding: 12px 16px; gap: 10px; }
  .fnc-form-actions { bottom: -12px; margin: 4px -16px -12px; padding: 8px 16px; }
  .fnc-action { height: 40px; }
}

@media (max-width: 640px) {
  .fnc-toolbar { padding: 0 4px; gap: 2px; }
  .fnc-toolbar .fnc-btn { width: 32px; height: 32px; }
  .fnc-toolbar .fnc-btn-wide, .fnc-toolbar .fnc-btn-label { width: auto; padding: 0 6px; }
  .fnc-toolbar .fnc-sep { margin: 0 2px; }
  .fnc-symbol { max-width: 140px; padding: 0 8px 0 6px; }
  /* Logo only on phones; the name is in the chart legend right below. */
  .fnc-toolbar .fnc-symbol:has(.fnc-avatar) :is(.fnc-symbol-name, .fnc-icon) { display: none; }
  .fnc-chip { padding: 0 8px; }
  .fnc-btn-label span { display: none; }
  .fnc-intervals { display: none; }
  .fnc-interval-current { display: inline; }
  .fnc-interval-menu { left: auto; right: -40px; }
  .fnc-btn-drawbar { display: flex; }
  .fnc-drawbar-tab, .fnc-drawbar-collapse { display: none; }
  .fnc-drawbar[data-collapsed='true'] { display: flex; opacity: 1; visibility: visible; pointer-events: auto; }
  /* The drawing bar slides over the chart instead of taking width. */
  .fnc-drawbar-host { position: absolute; left: 0; top: 0; bottom: 0; z-index: 5; pointer-events: none; width: auto; transition: none; }
  .fnc-drawbar-host > .fnc-drawbar { position: relative; }
  .fnc-drawbar {
    pointer-events: auto;
    transform: translateX(-100%);
    transition: transform 0.18s ease;
    box-shadow: 4px 0 16px rgb(0 0 0 / 0.08);
  }
  .fnc-drawbar[data-open='true'] { transform: none; }
  /* The selected drawing's bar: as wide as its buttons, centred at the chart's bottom (in as many
     rows as it takes on a narrower chart); its menus open upward over the chart, as wide as the bar. */
  .fnc-selbar {
    top: auto !important;
    bottom: 56px;
    left: 50% !important;
    right: auto;
    width: max-content;
    max-width: calc(100% - 16px);
    /* Docked: its grip (first, on the left) moves it about the chart's bottom, up and sideways. */
    --fnc-selbar-dock: bottom;
    transform: translate(calc(-50% + var(--fnc-selbar-shift, 0px)), calc(-1 * var(--fnc-selbar-lift, 0px)));
    flex-wrap: wrap;
    justify-content: center;
    row-gap: 4px;
  }
  .fnc-selbar-grip { width: 24px !important; }
  /* Its buttons close together (a finger still gets the full height): narrower, no gap between. */
  .fnc-selbar { gap: 0; padding: 4px; }
  .fnc-selbar .fnc-btn:not(.fnc-selbar-grip) { width: 28px; }
  .fnc-selbar > .fnc-sep { margin: 0 3px; }
  .fnc-selbar-menu { position: static; }
  .fnc-selbar-pop {
    top: auto;
    bottom: calc(100% + 6px);
    left: 0;
    right: 0;
    transform: none;
    min-width: 0;
    max-height: 55vh;
    overflow-y: auto;
  }
  .fnc-legend { left: 10px; right: 64px; }
  .fnc-backdrop { padding: 0; align-items: stretch; }
  .fnc-dialog { width: 100%; max-height: none; border-radius: 0; }
  .fnc-dialog.fnc-search-dialog { width: 100%; height: 100%; }
  .fnc-sr-footer, .fnc-sr-side, .fnc-hide-mobile, .fnc-sr-spark { display: none; }
  /* The interval button must stay whole; the symbol name truncates instead. */
  .fnc-symbol { flex: 0 1 auto; min-width: 36px; }
  /* MA rows wrap to two lines: [label \u2713 color width \xD7] / [source period] */
  .fnc-rows .fnc-row { flex-wrap: wrap; row-gap: 8px; padding-bottom: 10px; border-bottom: 1px solid var(--fnc-border); }
  /* Basis = row \u2212 indent(52) \u2212 gap(8) \u2212 period(72): too wide for line 1, so it always wraps. */
  .fnc-rows .fnc-select-source { order: 10; flex: 0 0 calc(100% - 132px); margin-left: 52px; }
  .fnc-rows .fnc-input-period { order: 11; }
  .fnc-rows .fnc-ind-btn { margin-left: auto; }
}

/* \u2500\u2500 \uC0C9 \uACE0\uB974\uAE30 (color-picker.tsx): a board of ready colors, the recent ones, and the browser's picker \u2500\u2500 */
.fnc-palette-wrap { display: inline-flex; flex: none; }
.fnc-palette-wrap > button { padding: 0; border: 0; font: inherit; }
.fnc-palette-wrap > .fnc-swatch { border-radius: 50%; cursor: pointer; }
.fnc-palette {
  position: fixed;
  z-index: 60;
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: max-content;
  padding: 10px;
  border-radius: 12px;
  background: var(--fnc-bg);
  color: var(--fnc-text);
  box-shadow: 0 8px 28px rgb(0 0 0 / 0.16), 0 0 0 1px var(--fnc-border);
  cursor: default;
}
@media (pointer: coarse) {
  /* \u{1F58C}'s board for a finger: cells up to 30px, as many as the screen's width and height leave room for. */
  .fnc-palette-big .fnc-palette-grid { --cell: min(30px, calc((100vw - 81px) / 10), calc((100dvh - 142px) / 8)); grid-template-columns: repeat(10, var(--cell)); gap: 5px; }
  .fnc-palette-big .fnc-palette-cell { width: var(--cell); height: var(--cell); }
}
.fnc-palette-board { display: flex; flex-direction: column; gap: 6px; }
/* The board's page layer: only the board takes taps, the page under it stays live. */
.fnc-root.fnc-layer.fnc-layer-pass { pointer-events: none; }
.fnc-layer-pass > * { pointer-events: auto; }
.fnc-palette-grid { display: grid; grid-template-columns: repeat(10, 20px); gap: 4px; }
.fnc-palette-cell { width: 20px; height: 20px; padding: 0; border: 0; border-radius: 5px; cursor: pointer; box-shadow: inset 0 0 0 1px rgb(127 127 127 / 0.22); }
.fnc-palette-cell:hover { transform: scale(1.12); }
.fnc-palette-cell[aria-selected='true'] { box-shadow: 0 0 0 2px var(--fnc-bg), 0 0 0 4px var(--fnc-text); }
.fnc-palette-cell:focus-visible { outline: 2px solid var(--fnc-accent); outline-offset: 1px; }
/* As wide as the board's grid, no wider (width 0 adds nothing to the board's own width). */
.fnc-palette-rgb { width: 0; min-width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)) minmax(0, 1.5fr); gap: 4px; padding-top: 4px; border-top: 1px solid var(--fnc-border); }
.fnc-palette-rgb label { display: flex; align-items: center; gap: 3px; min-width: 0; height: 28px; padding: 0 5px; border-radius: 6px; background: var(--fnc-surface); font-size: 11px; font-weight: 600; color: var(--fnc-text-2); }
.fnc-palette-rgb label:focus-within { box-shadow: inset 0 0 0 1px var(--fnc-accent); }
.fnc-palette-rgb input { flex: 1; min-width: 0; width: 100%; padding: 0; border: 0; background: none; font: inherit; font-size: 12px; font-weight: 500; font-variant-numeric: tabular-nums; color: var(--fnc-text); outline: none; -moz-appearance: textfield; }
.fnc-palette-rgb input::-webkit-outer-spin-button, .fnc-palette-rgb input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
.fnc-palette-title { padding-top: 4px; font-size: 11px; font-weight: 600; color: var(--fnc-text-2); }
.fnc-palette-custom { position: relative; display: flex; align-items: center; gap: 8px; height: 32px; margin-top: 2px; padding: 0 8px; border-top: 1px solid var(--fnc-border); font-size: 13px; color: var(--fnc-text); cursor: pointer; }
.fnc-palette-custom:hover { background: var(--fnc-surface); border-radius: 8px; }
.fnc-palette-custom-chip { width: 16px; height: 16px; border-radius: 4px; box-shadow: inset 0 0 0 1px rgb(127 127 127 / 0.3); }
.fnc-palette-custom input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; border: 0; padding: 0; }
.fnc-color-btn { box-shadow: inset 0 0 0 3px var(--fnc-bg); }
.fnc-part { gap: 10px; }

/* \uC790\uC11D \uC138\uAE30: two lines each (name, what it does) \u2014 the row grows to hold them. */
.fnc-magnet-menu { width: max-content; min-width: 240px; }
.fnc-tool-menu .fnc-magnet-item { height: auto; padding: 9px 10px; align-items: flex-start; gap: 10px; white-space: normal; }
.fnc-magnet-item > svg { flex: none; margin-top: 1px; }
.fnc-magnet-item > span { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.fnc-magnet-item b { font-size: 14px; font-weight: 600; line-height: 20px; color: var(--fnc-text); }
.fnc-magnet-item small { font-size: 12px; line-height: 17px; color: var(--fnc-text-2); white-space: nowrap; }
.fnc-magnet-item + .fnc-magnet-item { margin-top: 2px; }
`
);
var STYLE_ID = "fnc-styles";
function injectStyles(doc = document) {
  if (doc.getElementById(STYLE_ID)) return;
  const style = doc.createElement("style");
  style.id = STYLE_ID;
  style.textContent = CSS;
  doc.head.appendChild(style);
}

// src/shell.ts
var THEME_VARS = {
  background: "--fnc-bg",
  surface: "--fnc-surface",
  text: "--fnc-text",
  textSecondary: "--fnc-text-2",
  border: "--fnc-border",
  up: "--fnc-up",
  down: "--fnc-down",
  accent: "--fnc-accent",
  fontFamily: "--fnc-font"
};
function applyThemeVars(el, theme) {
  for (const [key, cssVar] of Object.entries(THEME_VARS)) {
    el.style.setProperty(cssVar, String(theme[key]));
  }
  el.style.setProperty("--fnc-radius", `${theme.radius}px`);
}
function div(className, parent) {
  const el = document.createElement("div");
  el.className = className;
  parent?.appendChild(el);
  return el;
}
function bindTooltips(root) {
  const tip = div("fnc-tip", root);
  tip.setAttribute("role", "tooltip");
  tip.id = `fnc-tip-${Math.random().toString(36).slice(2, 8)}`;
  let current = null;
  let timer;
  let hiddenAt = 0;
  const place = (el) => {
    const r3 = el.getBoundingClientRect();
    const w2 = tip.offsetWidth;
    const h3 = tip.offsetHeight;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let side = el.closest(".fnc-nav") ? "top" : "bottom";
    if (side === "bottom" && r3.bottom + h3 + 10 > vh) side = "top";
    let left = el.closest(".fnc-drawbar") ? r3.left : r3.left + r3.width / 2 - w2 / 2;
    const top = side === "top" ? r3.top - h3 - 6 : r3.bottom + 6;
    left = Math.max(4, Math.min(vw - w2 - 4, left));
    tip.style.left = `${Math.round(left)}px`;
    tip.style.top = `${Math.round(top)}px`;
    tip.dataset.side = side;
  };
  const show = (el) => {
    const text = el.dataset.tip;
    if (!text || !el.isConnected || el.closest('.fnc-tool-group[data-open="true"]')) return;
    tip.textContent = text;
    el.setAttribute("aria-describedby", tip.id);
    place(el);
    tip.classList.add("is-on");
  };
  const hide = () => {
    clearTimeout(timer);
    if (tip.classList.contains("is-on")) hiddenAt = Date.now();
    tip.classList.remove("is-on");
    current?.removeAttribute("aria-describedby");
    current = null;
  };
  const target = (e3) => e3.target instanceof Element ? e3.target.closest("[data-tip]") : null;
  const onOver = (e3) => {
    if (e3.pointerType === "touch") return;
    const el = target(e3);
    if (el === current) return;
    hide();
    if (!el || !root.contains(el)) return;
    current = el;
    timer = setTimeout(() => show(el), Date.now() - hiddenAt < 300 ? 0 : 350);
  };
  const onFocus = (e3) => {
    const el = target(e3);
    if (!el || !e3.target.matches?.(":focus-visible")) return;
    hide();
    current = el;
    show(el);
  };
  root.addEventListener("pointerover", onOver);
  root.addEventListener("pointerleave", hide);
  root.addEventListener("pointerdown", hide, true);
  root.addEventListener("wheel", hide, { passive: true });
  root.addEventListener("focusin", onFocus);
  root.addEventListener("focusout", hide);
  root.addEventListener("fnc-hide-tip", hide);
  return () => {
    hide();
    root.removeEventListener("pointerover", onOver);
    root.removeEventListener("pointerleave", hide);
    root.removeEventListener("pointerdown", hide, true);
    root.removeEventListener("wheel", hide);
    root.removeEventListener("focusin", onFocus);
    root.removeEventListener("focusout", hide);
    root.removeEventListener("fnc-hide-tip", hide);
    tip.remove();
  };
}
function createShell(container, options) {
  injectStyles(container.ownerDocument);
  const storage = createStorage(options.storageKey);
  const win = container.ownerDocument.defaultView;
  const darkQuery = win?.matchMedia?.("(prefers-color-scheme: dark)") ?? null;
  let scheme = options.colorScheme;
  let themePatch = { ...options.theme };
  let panes = () => [];
  const isDark = () => scheme === "system" ? !!darkQuery?.matches : scheme === "dark";
  const resolveTheme = () => ({ ...isDark() ? darkTheme : lightTheme, ...directionColors(options.direction), ...themePatch });
  let theme = resolveTheme();
  const root = div("fnc-root", container);
  root.translate = false;
  const applyScheme = () => {
    root.dataset.colorScheme = isDark() ? "dark" : "light";
    root.style.colorScheme = isDark() ? "dark" : "light";
    applyThemeVars(root, theme);
  };
  applyScheme();
  const toolbarHost = div("fnc-toolbar-host", root);
  const slots = {
    toolbar: div("fnc-slot fnc-slot-toolbar"),
    toolbarEnd: div("fnc-slot fnc-slot-toolbar-end"),
    belowToolbar: div("fnc-slot fnc-slot-below-toolbar", root),
    bottom: div("fnc-slot fnc-slot-bottom"),
    footer: div("fnc-slot fnc-slot-footer")
  };
  const unbindTips = bindTooltips(root);
  const body = div("fnc-body", root);
  const drawbarHost = options.drawingToolbar ? div("fnc-drawbar-host", body) : null;
  const main = div("fnc-main", body);
  const rangeHost = div("fnc-rangebar-host", main);
  main.appendChild(slots.bottom);
  root.appendChild(slots.footer);
  const refreshScheme = () => {
    theme = resolveTheme();
    applyScheme();
    for (const p3 of panes()) p3.chart.setTheme(theme);
  };
  const onSchemeChange = () => scheme === "system" && refreshScheme();
  darkQuery?.addEventListener?.("change", onSchemeChange);
  let favoriteIntervals = storage.get("favorite-intervals", [...options.favoriteIntervals]);
  let customIntervals = storage.get("custom-intervals", []);
  let drawbarCollapsed = storage.get("drawbar-collapsed", false);
  let favoriteTools = storage.get("favorite-tools", []);
  let keepDrawing = storage.get("keep-drawing", false);
  let drawingDefaults = storage.get("drawing-defaults", {});
  const isBuiltinCursor = (m3) => m3 === "cross" || m3 === "dot" || m3 === "arrow" || m3 === "demo" || m3 === "eraser";
  const storedCursor = storage.get("cursor-mode", "cross");
  let keptCursor = isBuiltinCursor(storedCursor) ? storedCursor : "cross";
  let cursorMode = keptCursor;
  const isMagnet = (m3) => m3 === "off" || m3 === "weak" || m3 === "strong";
  let magnetMode = isMagnet(storage.get("magnet", "off")) ? storage.get("magnet", "off") : "off";
  let magnetStrength = storage.get("magnet-strength", "strong") === "weak" ? "weak" : "strong";
  const magnetState = () => ({ magnet: magnetMode !== "off", magnetMode, magnetStrength });
  const applyMagnet = () => {
    for (const p3 of panes()) p3.chart.setMagnetMode(magnetMode);
    broadcast(magnetState());
  };
  const broadcast = (patch) => {
    for (const p3 of panes()) p3.store.set(patch);
  };
  const prefListeners = /* @__PURE__ */ new Set();
  const prefs = () => ({ favoriteIntervals: [...favoriteIntervals], customIntervals: [...customIntervals], favoriteTools: [...favoriteTools], keepDrawing, drawingDefaults: { ...drawingDefaults }, cursorMode: keptCursor, magnet: magnetMode, magnetStrength });
  const changed = () => {
    const now = prefs();
    for (const l3 of prefListeners) l3(now);
  };
  const isNativeFullscreen = () => document.fullscreenElement === root;
  const isFullscreen = () => isNativeFullscreen() || root.classList.contains("fnc-pseudo-fullscreen");
  const onFullscreenChange = () => broadcast({ fullscreen: isFullscreen() });
  document.addEventListener("fullscreenchange", onFullscreenChange);
  const pseudo = (on) => {
    root.classList.toggle("fnc-pseudo-fullscreen", on);
    onFullscreenChange();
  };
  return {
    root,
    toolbarHost,
    body,
    drawbarHost,
    main,
    rangeHost,
    slots,
    storage,
    theme: () => theme,
    sharedState: () => ({ fullscreen: isFullscreen(), favoriteIntervals, customIntervals, drawbarCollapsed, favoriteTools, keepDrawing, cursorMode, ...magnetState() }),
    setMagnetMode: (mode) => {
      if (!isMagnet(mode)) return;
      magnetMode = mode;
      storage.set("magnet", mode);
      if (mode !== "off") storage.set("magnet-strength", magnetStrength = mode);
      applyMagnet();
      changed();
    },
    setCursorMode: (mode) => {
      cursorMode = mode;
      const keep = isBuiltinCursor(mode) && mode !== keptCursor;
      if (keep) storage.set("cursor-mode", keptCursor = mode);
      for (const p3 of panes()) p3.chart.setCursorMode(mode);
      broadcast({ cursorMode });
      if (keep) changed();
    },
    drawingDefaults: () => drawingDefaults,
    saveDrawingDefaults: (defaults) => {
      drawingDefaults = defaults;
      storage.set("drawing-defaults", defaults);
      for (const p3 of panes()) p3.chart.setDrawingDefaults(defaults);
      changed();
    },
    toggleFavoriteTool: (tool) => {
      favoriteTools = favoriteTools.includes(tool) ? favoriteTools.filter((x3) => x3 !== tool) : [...favoriteTools, tool];
      storage.set("favorite-tools", favoriteTools);
      broadcast({ favoriteTools });
      changed();
    },
    setKeepDrawing: (on) => {
      keepDrawing = on;
      storage.set("keep-drawing", on);
      for (const p3 of panes()) p3.chart.setKeepDrawingTool(on);
      broadcast({ keepDrawing });
      changed();
    },
    setDrawingsHidden: (hidden) => {
      for (const p3 of panes()) p3.chart.setDrawingsHidden(hidden);
    },
    setPanes: (get) => {
      panes = get;
    },
    setTheme: (patch) => {
      themePatch = { ...themePatch, ...patch };
      refreshScheme();
    },
    setColorScheme: (next) => {
      scheme = next;
      refreshScheme();
    },
    isFullscreen,
    toggleFullscreen: () => {
      if (isNativeFullscreen()) void document.exitFullscreen();
      else if (root.classList.contains("fnc-pseudo-fullscreen")) pseudo(false);
      else if (root.requestFullscreen && document.fullscreenEnabled) root.requestFullscreen().catch(() => pseudo(true));
      else pseudo(true);
    },
    setDrawbarCollapsed: (collapsed) => {
      drawbarCollapsed = collapsed;
      storage.set("drawbar-collapsed", collapsed);
      broadcast({ drawbarCollapsed });
    },
    addCustomInterval: (res) => {
      if (customIntervals.includes(res)) return;
      customIntervals = [...customIntervals, res];
      storage.set("custom-intervals", customIntervals);
      broadcast({ customIntervals });
      changed();
    },
    removeCustomInterval: (res) => {
      customIntervals = customIntervals.filter((r3) => r3 !== res);
      storage.set("custom-intervals", customIntervals);
      if (favoriteIntervals.includes(res)) {
        favoriteIntervals = favoriteIntervals.filter((r3) => r3 !== res);
        storage.set("favorite-intervals", favoriteIntervals);
      }
      broadcast({ customIntervals, favoriteIntervals });
      changed();
    },
    toggleFavoriteInterval: (res) => {
      favoriteIntervals = favoriteIntervals.includes(res) ? favoriteIntervals.filter((r3) => r3 !== res) : [...favoriteIntervals, res];
      storage.set("favorite-intervals", favoriteIntervals);
      broadcast({ favoriteIntervals });
      options.onFavoriteIntervalsChange?.(favoriteIntervals);
      changed();
    },
    preferences: prefs,
    setPreferences: (patch) => {
      const list = (v3, ok) => Array.isArray(v3) && v3.every(ok) ? v3 : void 0;
      const str = (x3) => typeof x3 === "string" && x3.length > 0 && x3.length < 40;
      const fav = list(patch.favoriteIntervals, str);
      const custom = list(patch.customIntervals, str);
      const tools = list(patch.favoriteTools, str);
      if (fav) storage.set("favorite-intervals", favoriteIntervals = fav);
      if (custom) storage.set("custom-intervals", customIntervals = custom);
      if (tools) storage.set("favorite-tools", favoriteTools = tools);
      if (typeof patch.keepDrawing === "boolean") {
        storage.set("keep-drawing", keepDrawing = patch.keepDrawing);
        for (const p3 of panes()) p3.chart.setKeepDrawingTool(keepDrawing);
      }
      if (patch.drawingDefaults && typeof patch.drawingDefaults === "object") {
        storage.set("drawing-defaults", drawingDefaults = patch.drawingDefaults);
        for (const p3 of panes()) p3.chart.setDrawingDefaults(drawingDefaults);
      }
      if (patch.cursorMode === "cross" || patch.cursorMode === "dot" || patch.cursorMode === "arrow") {
        const mode = patch.cursorMode;
        storage.set("cursor-mode", keptCursor = cursorMode = mode);
        for (const p3 of panes()) p3.chart.setCursorMode(mode);
      }
      if (patch.magnetStrength === "weak" || patch.magnetStrength === "strong") storage.set("magnet-strength", magnetStrength = patch.magnetStrength);
      if (isMagnet(patch.magnet)) {
        storage.set("magnet", magnetMode = patch.magnet);
        applyMagnet();
      }
      broadcast({ favoriteIntervals, customIntervals, favoriteTools, keepDrawing, cursorMode, ...magnetState() });
    },
    onPreferences: (listener) => {
      prefListeners.add(listener);
      return () => prefListeners.delete(listener);
    },
    destroy: () => {
      unbindTips();
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      darkQuery?.removeEventListener?.("change", onSchemeChange);
      if (isNativeFullscreen()) void document.exitFullscreen();
      root.remove();
    }
  };
}
function bindWidgetKeys(shell, active, searchHotkey, extra, shortcuts = true) {
  const { root } = shell;
  let focused = false;
  const onPointerDown = (e3) => focused = root.contains(e3.target);
  const onKeyDown = (e3) => {
    const pane = active();
    if (!pane) return;
    const s3 = pane.store.get();
    const target = e3.target;
    const typing = !!target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
    const key = e3.key.toLowerCase();
    if (shortcuts && focused && !typing && !s3.dialog && !s3.searchOpen && (e3.ctrlKey || e3.metaKey) && !e3.altKey && (key === "z" || key === "y")) {
      e3.preventDefault();
      if (key === "y" || e3.shiftKey) pane.chart.redo();
      else pane.chart.undo();
      return;
    }
    if (searchHotkey && (e3.ctrlKey || e3.metaKey) && e3.key.toLowerCase() === "k" && pane.canSearch && !s3.dialog) {
      e3.preventDefault();
      pane.store.set({ searchOpen: true });
      return;
    }
    if (e3.key === "Escape" && !e3.defaultPrevented && (s3.searchOpen || s3.dialog)) {
      e3.preventDefault();
      pane.store.set(s3.searchOpen ? { searchOpen: false } : { dialog: null });
      return;
    }
    if (e3.key === "Escape" && root.classList.contains("fnc-pseudo-fullscreen") && !s3.searchOpen && !s3.dialog) {
      shell.toggleFullscreen();
      return;
    }
    if (shortcuts && extra?.(e3)) e3.preventDefault();
  };
  const onKeyUp = (e3) => {
    const pane = active();
    if (!pane) return;
    const s3 = pane.store.get();
    if (e3.key === "Escape" && (s3.searchOpen || s3.dialog)) pane.store.set(s3.searchOpen ? { searchOpen: false } : { dialog: null });
  };
  document.addEventListener("keydown", onKeyDown);
  document.addEventListener("keyup", onKeyUp);
  document.addEventListener("pointerdown", onPointerDown, true);
  return () => {
    document.removeEventListener("keydown", onKeyDown);
    document.removeEventListener("keyup", onKeyUp);
    document.removeEventListener("pointerdown", onPointerDown, true);
  };
}

// src/components/page-layer.ts
var LOOK_VARS = ["--fnc-accent", "--fnc-bg", "--fnc-border", "--fnc-danger", "--fnc-down", "--fnc-font", "--fnc-radius", "--fnc-shadow", "--fnc-surface", "--fnc-text", "--fnc-text-2", "--fnc-text-3", "--fnc-tip-bg", "--fnc-tip-text", "--fnc-up"];
function usePageLayer(anchor, settings) {
  const [layer, setLayer] = s2(null);
  d2(() => {
    const at = anchor.current;
    if (!at) return;
    const doc = at.ownerDocument;
    const el = doc.createElement("div");
    el.className = "fnc-root fnc-layer";
    el.translate = false;
    (doc.fullscreenElement ?? doc.body).appendChild(el);
    const unbindTips = bindTooltips(el);
    setLayer(el);
    return () => {
      unbindTips();
      el.remove();
    };
  }, []);
  d2(() => {
    const at = anchor.current;
    if (!at || !layer) return;
    const copy = () => {
      const widget = at.closest(".fnc-root");
      const from = at.closest(".fnc-stage") ?? widget ?? at;
      if (widget?.dataset.colorScheme) layer.dataset.colorScheme = widget.dataset.colorScheme;
      const dir = widget?.closest("[dir]")?.getAttribute("dir");
      if (dir) layer.setAttribute("dir", dir);
      const cs = getComputedStyle(from);
      for (const name of LOOK_VARS) {
        const value = cs.getPropertyValue(name).trim();
        if (value) layer.style.setProperty(name, value);
        else layer.style.removeProperty(name);
      }
    };
    copy();
    const frame = requestAnimationFrame(copy);
    return () => cancelAnimationFrame(frame);
  }, [layer, settings]);
  return layer;
}

// src/components/color-picker.tsx
var GRAYS = ["#FFFFFF", "#F2F4F6", "#D1D6DB", "#B0B8C1", "#8B95A1", "#6B7684", "#4E5968", "#333D4B", "#191F28", "#000000"];
var HUES = ["#F04452", "#FF9F0A", "#FFD43B", "#94D82D", "#12B886", "#15AABF", "#3182F6", "#4C6EF5", "#7048E8", "#E64980"];
var hex = (n2) => Math.round(Math.max(0, Math.min(255, n2))).toString(16).padStart(2, "0");
function mix(color, t3) {
  const v3 = [1, 3, 5].map((i3) => parseInt(color.slice(i3, i3 + 2), 16));
  const to = t3 > 0 ? 255 : 0;
  const k3 = Math.abs(t3);
  return `#${v3.map((c3) => hex(c3 + (to - c3) * k3)).join("")}`.toUpperCase();
}
var PALETTE = [GRAYS, ...[0.75, 0.5, 0.25].map((t3) => HUES.map((c3) => mix(c3, t3))), HUES, ...[-0.25, -0.5].map((t3) => HUES.map((c3) => mix(c3, t3)))];
var RECENT_KEY = "fnc-drawing-colors";
var RECENT_MAX = 10;
function recentColors() {
  try {
    const list = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]");
    return Array.isArray(list) ? list.filter((c3) => typeof c3 === "string" && /^#[0-9a-f]{6}$/i.test(c3)).slice(0, RECENT_MAX) : [];
  } catch {
    return [];
  }
}
function rememberColor(color) {
  const next = [color, ...recentColors().filter((c3) => c3.toLowerCase() !== color.toLowerCase())].slice(0, RECENT_MAX);
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
  }
  return next;
}
var MARGIN = 8;
var same = (a4, b) => a4.slice(0, 7).toLowerCase() === b.slice(0, 7).toLowerCase();
function PaletteBoard({ value, label, t: t3, onPick, onCustom }) {
  const [recent, setRecent] = s2(recentColors);
  const swatch = (color) => /* @__PURE__ */ a3(
    "button",
    {
      type: "button",
      class: "fnc-palette-cell",
      role: "option",
      style: { background: color },
      "aria-label": color,
      "aria-selected": same(color, value),
      onClick: () => onPick(color)
    },
    color
  );
  const hex63 = /^#[0-9a-f]{6}/i.test(value) ? value.slice(0, 7) : "";
  const typed = onCustom ?? onPick;
  const rgb = [1, 3, 5].map((i3) => hex63 ? parseInt(hex63.slice(i3, i3 + 2), 16) : 0);
  const [hexText, setHexText] = s2(hex63.slice(1).toUpperCase());
  y2(() => setHexText(hex63.slice(1).toUpperCase()), [hex63]);
  const channel = (i3, text) => {
    const n2 = Number(text);
    if (text === "" || !Number.isFinite(n2)) return;
    const next = [...rgb];
    next[i3] = Math.max(0, Math.min(255, Math.round(n2)));
    typed(`#${next.map(hex).join("")}`.toUpperCase());
  };
  const keep = () => hex63 && setRecent(rememberColor(hex63.toUpperCase()));
  return /* @__PURE__ */ a3("div", { class: "fnc-palette-board", children: [
    /* @__PURE__ */ a3("div", { class: "fnc-palette-grid", role: "listbox", "aria-label": label, children: PALETTE.map((row2) => row2.map(swatch)) }),
    recent.length > 0 && /* @__PURE__ */ a3($, { children: [
      /* @__PURE__ */ a3("div", { class: "fnc-palette-title", children: t3.paletteRecent }),
      /* @__PURE__ */ a3("div", { class: "fnc-palette-grid", role: "listbox", "aria-label": t3.paletteRecent, children: recent.map(swatch) })
    ] }),
    /* @__PURE__ */ a3("div", { class: "fnc-palette-rgb", children: [
      ["R", "G", "B"].map((name, i3) => /* @__PURE__ */ a3("label", { children: [
        /* @__PURE__ */ a3("span", { children: name }),
        /* @__PURE__ */ a3("input", { type: "number", min: 0, max: 255, inputMode: "numeric", "aria-label": name, value: rgb[i3], onInput: (e3) => channel(i3, e3.target.value), onBlur: keep })
      ] }, name)),
      /* @__PURE__ */ a3("label", { class: "fnc-palette-hex", children: [
        /* @__PURE__ */ a3("span", { children: "#" }),
        /* @__PURE__ */ a3(
          "input",
          {
            maxLength: 6,
            spellcheck: false,
            "aria-label": "HEX",
            value: hexText,
            onInput: (e3) => {
              const v3 = e3.target.value.replace(/[^0-9a-f]/gi, "").slice(0, 6).toUpperCase();
              setHexText(v3);
              if (v3.length === 6) typed(`#${v3}`);
            },
            onBlur: keep
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a3("label", { class: "fnc-palette-custom", children: [
      /* @__PURE__ */ a3("span", { class: "fnc-palette-custom-chip", style: { background: hex63 || "#3182F6" } }),
      /* @__PURE__ */ a3("span", { children: t3.paletteCustom }),
      /* @__PURE__ */ a3(
        "input",
        {
          type: "color",
          value: hex63.toLowerCase() || "#3182f6",
          onInput: (e3) => (onCustom ?? onPick)(e3.target.value),
          onChange: (e3) => setRecent(rememberColor(e3.target.value))
        }
      )
    ] })
  ] });
}
function ColorPicker({
  value,
  label,
  t: t3,
  onPick,
  class: cls,
  style,
  tip,
  boardClass,
  onOpen,
  children
}) {
  const [open, setOpen] = s2(false);
  const wrap = _2(null);
  const button = _2(null);
  const pop = _2(null);
  y2(() => {
    if (!open) return;
    const close = (e3) => !wrap.current?.contains(e3.target) && !pop.current?.contains(e3.target) && setOpen(false);
    const esc = (e3) => {
      if (e3.key !== "Escape") return;
      e3.stopPropagation();
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", close, true);
    document.addEventListener("keydown", esc, true);
    return () => {
      document.removeEventListener("pointerdown", close, true);
      document.removeEventListener("keydown", esc, true);
    };
  }, [open]);
  return /* @__PURE__ */ a3("span", { class: "fnc-palette-wrap", ref: wrap, children: [
    /* @__PURE__ */ a3(
      "button",
      {
        type: "button",
        ref: button,
        class: cls,
        style,
        "data-tip": tip,
        "aria-label": label,
        "aria-haspopup": "listbox",
        "aria-expanded": open,
        onClick: () => {
          if (!open) onOpen?.();
          setOpen(!open);
        },
        children
      }
    ),
    open && /* @__PURE__ */ a3(FloatingBoard, { anchor: button, pop, label, class: boardClass, children: /* @__PURE__ */ a3(
      PaletteBoard,
      {
        value,
        label,
        t: t3,
        onPick: (color) => {
          onPick(color);
          setOpen(false);
        },
        onCustom: onPick
      }
    ) })
  ] });
}
function FloatingBoard({ anchor, pop, label, class: cls, children }) {
  const layer = usePageLayer(anchor);
  d2(() => {
    const el = pop.current;
    const a4 = anchor.current;
    if (!layer || !el || !a4) return;
    layer.classList.add("fnc-layer-pass");
    const place = () => {
      const r3 = a4.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      const vh = document.documentElement.clientHeight;
      const below = r3.bottom + 6;
      const top = below + el.offsetHeight + MARGIN <= vh ? below : Math.max(MARGIN, r3.top - 6 - el.offsetHeight);
      const left = Math.max(MARGIN, Math.min(vw - MARGIN - el.offsetWidth, r3.left));
      el.style.left = `${Math.round(left)}px`;
      el.style.top = `${Math.round(top)}px`;
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [layer]);
  if (!layer) return null;
  return U(
    /* @__PURE__ */ a3("div", { class: cls ? `fnc-palette ${cls}` : "fnc-palette", ref: pop, role: "dialog", "aria-label": label, onKeyDown: (e3) => e3.key !== "Escape" && e3.stopPropagation(), children }),
    layer
  );
}

// src/components/hover-open.ts
var HIDE_TIP = "fnc-hide-tip";
var OPEN_MS = 140;
var CLOSE_MS = 260;
function useHoverOpen(open, onOpen, group) {
  const timer = _2(null);
  const byHover = _2(false);
  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  y2(() => {
    if (open) {
      group?.current?.dispatchEvent(new CustomEvent(HIDE_TIP, { bubbles: true }));
      return;
    }
    byHover.current = false;
    clear();
  }, [open]);
  y2(() => clear, []);
  return {
    onPointerEnter: (e3) => {
      if (e3.pointerType !== "mouse") return;
      clear();
      if (open) return;
      timer.current = setTimeout(() => {
        byHover.current = true;
        onOpen(true);
      }, OPEN_MS);
    },
    onPointerLeave: (e3) => {
      if (e3.pointerType !== "mouse") return;
      clear();
      if (!open || !byHover.current) return;
      timer.current = setTimeout(() => onOpen(false), CLOSE_MS);
    },
    /** The corner button: opens or closes the list — or, when hovering opened it, keeps it open until a click outside. */
    toggle: () => {
      clear();
      if (open && byHover.current) {
        byHover.current = false;
        return;
      }
      onOpen(!open);
    }
  };
}

// src/components/keep-in-view.ts
var MARGIN2 = 8;
function useKeepInView(open) {
  const ref = _2(null);
  d2(() => {
    const el = ref.current;
    if (!open || !el) return;
    el.style.translate = "";
    const fit2 = () => {
      el.style.translate = "";
      el.style.maxHeight = "";
      const r3 = el.getBoundingClientRect();
      const root = el.closest(".fnc-root")?.getBoundingClientRect();
      const maxY = Math.min(document.documentElement.clientHeight, root?.bottom ?? Infinity) - MARGIN2;
      if (r3.bottom > maxY) {
        el.style.maxHeight = `${Math.max(120, Math.floor(maxY - r3.top))}px`;
        el.style.overflowY = "auto";
      }
      const minX = Math.max(0, root?.left ?? 0) + MARGIN2;
      const maxX = Math.min(document.documentElement.clientWidth, root?.right ?? Infinity) - MARGIN2;
      let dx = 0;
      if (r3.right > maxX) dx = maxX - r3.right;
      if (r3.left + dx < minX) dx = minX - r3.left;
      if (dx) el.style.translate = `${Math.round(dx)}px 0`;
    };
    fit2();
    window.addEventListener("resize", fit2);
    return () => window.removeEventListener("resize", fit2);
  }, [open]);
  return ref;
}
function useBesideAnchor(open, anchor) {
  const ref = _2(null);
  d2(() => {
    const el = ref.current;
    const a4 = anchor.current;
    if (!open || !el || !a4) return;
    const place = () => {
      const r3 = a4.getBoundingClientRect();
      el.style.position = "fixed";
      el.style.left = "0px";
      el.style.top = "0px";
      const origin = el.getBoundingClientRect();
      const vh = document.documentElement.clientHeight;
      const top = Math.max(MARGIN2, Math.min(r3.top, vh - MARGIN2 - el.offsetHeight));
      el.style.left = `${Math.round(r3.right + 8 - origin.left)}px`;
      el.style.top = `${Math.round(top - origin.top)}px`;
    };
    place();
    const bar = a4.closest(".fnc-drawbar");
    window.addEventListener("resize", place);
    bar?.addEventListener("scroll", place);
    return () => {
      window.removeEventListener("resize", place);
      bar?.removeEventListener("scroll", place);
    };
  }, [open]);
  return ref;
}

// src/tabler-icons.ts
var TABLER_OUTLINE = {
  "adjustments-horizontal": [["path", { "d": "M12 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }], ["path", { "d": "M4 6l8 0" }], ["path", { "d": "M16 6l4 0" }], ["path", { "d": "M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }], ["path", { "d": "M4 12l2 0" }], ["path", { "d": "M10 12l10 0" }], ["path", { "d": "M15 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }], ["path", { "d": "M4 18l11 0" }], ["path", { "d": "M19 18l1 0" }]],
  "arrow-back-up": [["path", { "d": "M9 14l-4 -4l4 -4" }], ["path", { "d": "M5 10h11a4 4 0 1 1 0 8h-1" }]],
  "arrow-bar-to-down": [["path", { "d": "M4 20l16 0" }], ["path", { "d": "M12 14l0 -10" }], ["path", { "d": "M12 14l4 -4" }], ["path", { "d": "M12 14l-4 -4" }]],
  "arrow-bar-to-up": [["path", { "d": "M12 10l0 10" }], ["path", { "d": "M12 10l4 4" }], ["path", { "d": "M12 10l-4 4" }], ["path", { "d": "M4 4l16 0" }]],
  "arrow-forward-up": [["path", { "d": "M15 14l4 -4l-4 -4" }], ["path", { "d": "M19 10h-11a4 4 0 1 0 0 8h1" }]],
  "arrows-diff": [["path", { "d": "M11 16h10" }], ["path", { "d": "M11 16l4 4" }], ["path", { "d": "M11 16l4 -4" }], ["path", { "d": "M13 8h-10" }], ["path", { "d": "M13 8l-4 4" }], ["path", { "d": "M13 8l-4 -4" }]],
  "arrows-maximize": [["path", { "d": "M16 4l4 0l0 4" }], ["path", { "d": "M14 10l6 -6" }], ["path", { "d": "M8 20l-4 0l0 -4" }], ["path", { "d": "M4 20l6 -6" }], ["path", { "d": "M16 20l4 0l0 -4" }], ["path", { "d": "M14 14l6 6" }], ["path", { "d": "M8 4l-4 0l0 4" }], ["path", { "d": "M4 4l6 6" }]],
  "arrows-minimize": [["path", { "d": "M5 9l4 0l0 -4" }], ["path", { "d": "M3 3l6 6" }], ["path", { "d": "M5 15l4 0l0 4" }], ["path", { "d": "M3 21l6 -6" }], ["path", { "d": "M19 9l-4 0l0 -4" }], ["path", { "d": "M15 9l6 -6" }], ["path", { "d": "M19 15l-4 0l0 4" }], ["path", { "d": "M15 15l6 6" }]],
  "arrows-move": [["path", { "d": "M18 9l3 3l-3 3" }], ["path", { "d": "M15 12h6" }], ["path", { "d": "M6 9l-3 3l3 3" }], ["path", { "d": "M3 12h6" }], ["path", { "d": "M9 18l3 3l3 -3" }], ["path", { "d": "M12 15v6" }], ["path", { "d": "M15 6l-3 -3l-3 3" }], ["path", { "d": "M12 3v6" }]],
  "arrows-vertical": [["path", { "d": "M8 7l4 -4l4 4" }], ["path", { "d": "M8 17l4 4l4 -4" }], ["path", { "d": "M12 3l0 18" }]],
  "aspect-ratio": [["path", { "d": "M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10" }], ["path", { "d": "M7 12v-3h3" }], ["path", { "d": "M17 12v3h-3" }]],
  "bell": [["path", { "d": "M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6" }], ["path", { "d": "M9 17v1a3 3 0 0 0 6 0v-1" }]],
  "calendar": [["path", { "d": "M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12" }], ["path", { "d": "M16 3v4" }], ["path", { "d": "M8 3v4" }], ["path", { "d": "M4 11h16" }]],
  "camera": [["path", { "d": "M5 7h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2" }], ["path", { "d": "M9 13a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" }]],
  "chart-line": [["path", { "d": "M4 19l16 0" }], ["path", { "d": "M4 15l4 -6l4 2l4 -5l4 4" }]],
  "check": [["path", { "d": "M5 12l5 5l10 -10" }]],
  "chevron-down": [["path", { "d": "M6 9l6 6l6 -6" }]],
  "chevron-left": [["path", { "d": "M15 6l-6 6l6 6" }]],
  "chevron-right": [["path", { "d": "M9 6l6 6l-6 6" }]],
  "chevron-up": [["path", { "d": "M6 15l6 -6l6 6" }]],
  "chevrons-left": [["path", { "d": "M11 7l-5 5l5 5" }], ["path", { "d": "M17 7l-5 5l5 5" }]],
  "chevrons-right": [["path", { "d": "M7 7l5 5l-5 5" }], ["path", { "d": "M13 7l5 5l-5 5" }]],
  "clock": [["path", { "d": "M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" }], ["path", { "d": "M12 7v5l3 3" }]],
  "copy": [["path", { "d": "M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666" }], ["path", { "d": "M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1" }]],
  "dice-3": [["path", { "d": "M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14" }], ["path", { "d": "M8 8.5a.5 .5 0 1 0 1 0a.5 .5 0 1 0 -1 0", "fill": "currentColor" }], ["path", { "d": "M15 15.5a.5 .5 0 1 0 1 0a.5 .5 0 1 0 -1 0", "fill": "currentColor" }], ["path", { "d": "M11.5 12a.5 .5 0 1 0 1 0a.5 .5 0 1 0 -1 0", "fill": "currentColor" }]],
  "eraser": [["path", { "d": "M19 20h-10.5l-4.21 -4.3a1 1 0 0 1 0 -1.41l10 -10a1 1 0 0 1 1.41 0l5 5a1 1 0 0 1 0 1.41l-9.2 9.3" }], ["path", { "d": "M18 13.3l-6.3 -6.3" }]],
  "eye": [["path", { "d": "M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }], ["path", { "d": "M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" }]],
  "eye-off": [["path", { "d": "M10.585 10.587a2 2 0 0 0 2.829 2.828" }], ["path", { "d": "M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87" }], ["path", { "d": "M3 3l18 18" }]],
  "grip-vertical": [["path", { "d": "M8 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }], ["path", { "d": "M8 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }], ["path", { "d": "M8 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }], ["path", { "d": "M14 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }], ["path", { "d": "M14 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }], ["path", { "d": "M14 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }]],
  "letter-t": [["path", { "d": "M6 4l12 0" }], ["path", { "d": "M12 4l0 16" }]],
  "link": [["path", { "d": "M9 15l6 -6" }], ["path", { "d": "M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464" }], ["path", { "d": "M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463" }]],
  "lock": [["path", { "d": "M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6" }], ["path", { "d": "M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" }], ["path", { "d": "M8 11v-4a4 4 0 1 1 8 0v4" }]],
  "lock-open": [["path", { "d": "M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -6" }], ["path", { "d": "M11 16a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }], ["path", { "d": "M8 11v-5a4 4 0 0 1 8 0" }]],
  "magnet": [["path", { "d": "M4 13v-8a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v8a2 2 0 0 0 6 0v-8a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v8a8 8 0 0 1 -16 0" }], ["path", { "d": "M4 8l5 0" }], ["path", { "d": "M15 8l4 0" }]],
  "maximize": [["path", { "d": "M4 8v-2a2 2 0 0 1 2 -2h2" }], ["path", { "d": "M4 16v2a2 2 0 0 0 2 2h2" }], ["path", { "d": "M16 4h2a2 2 0 0 1 2 2v2" }], ["path", { "d": "M16 20h2a2 2 0 0 0 2 -2v-2" }]],
  "minimize": [["path", { "d": "M15 19v-2a2 2 0 0 1 2 -2h2" }], ["path", { "d": "M15 5v2a2 2 0 0 0 2 2h2" }], ["path", { "d": "M5 15h2a2 2 0 0 1 2 2v2" }], ["path", { "d": "M5 9h2a2 2 0 0 0 2 -2v-2" }]],
  "minus": [["path", { "d": "M5 12l14 0" }]],
  "palette": [["path", { "d": "M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25" }], ["path", { "d": "M7.5 10.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }], ["path", { "d": "M11.5 7.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }], ["path", { "d": "M15.5 10.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }]],
  "pencil": [["path", { "d": "M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" }], ["path", { "d": "M13.5 6.5l4 4" }]],
  "player-skip-back": [["path", { "d": "M20 5v14l-12 -7l12 -7" }], ["path", { "d": "M4 5l0 14" }]],
  "player-skip-forward": [["path", { "d": "M4 5v14l12 -7l-12 -7" }], ["path", { "d": "M20 5l0 14" }]],
  "plus": [["path", { "d": "M12 5l0 14" }], ["path", { "d": "M5 12l14 0" }]],
  "pointer": [["path", { "d": "M7.904 17.563a1.2 1.2 0 0 0 2.228 .308l2.09 -3.093l4.907 4.907a1.067 1.067 0 0 0 1.509 0l1.047 -1.047a1.067 1.067 0 0 0 0 -1.509l-4.907 -4.907l3.113 -2.09a1.2 1.2 0 0 0 -.309 -2.228l-13.582 -3.904l3.904 13.563" }]],
  "refresh": [["path", { "d": "M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4" }], ["path", { "d": "M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4" }]],
  "search": [["path", { "d": "M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" }], ["path", { "d": "M21 21l-6 -6" }]],
  "settings": [["path", { "d": "M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065" }], ["path", { "d": "M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" }]],
  "stack-2": [["path", { "d": "M12 4l-8 4l8 4l8 -4l-8 -4" }], ["path", { "d": "M4 12l8 4l8 -4" }], ["path", { "d": "M4 16l8 4l8 -4" }]],
  "star": [["path", { "d": "M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873l-6.158 -3.245" }]],
  "template": [["path", { "d": "M4 5a1 1 0 0 1 1 -1h14a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-14a1 1 0 0 1 -1 -1l0 -2" }], ["path", { "d": "M4 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -6" }], ["path", { "d": "M14 12l6 0" }], ["path", { "d": "M14 16l6 0" }], ["path", { "d": "M14 20l6 0" }]],
  "trash": [["path", { "d": "M4 7l16 0" }], ["path", { "d": "M10 11l0 6" }], ["path", { "d": "M14 11l0 6" }], ["path", { "d": "M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" }], ["path", { "d": "M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" }]],
  "wind": [["path", { "d": "M5 8h8.5a2.5 2.5 0 1 0 -2.34 -3.24" }], ["path", { "d": "M3 12h15.5a2.5 2.5 0 1 1 -2.34 3.24" }], ["path", { "d": "M4 16h5.5a2.5 2.5 0 1 1 -2.34 3.24" }]],
  "x": [["path", { "d": "M18 6l-12 12" }], ["path", { "d": "M6 6l12 12" }]]
};
var TABLER_FILLED = {
  "player-pause": [["path", { "d": "M9 4h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2z" }], ["path", { "d": "M17 4h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2z" }]],
  "player-play": [["path", { "d": "M6 4v16a1 1 0 0 0 1.524 .852l13 -8a1 1 0 0 0 0 -1.704l-13 -8a1 1 0 0 0 -1.524 .852z" }]],
  "star": [["path", { "d": "M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z" }]]
};

// src/icons.tsx
var TABLER_STROKE = 1.75;
function Tabler({ name, size = 20 }) {
  return /* @__PURE__ */ a3("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": TABLER_STROKE, "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true", children: TABLER_OUTLINE[name].map(([tag, attrs], i3) => k(tag, { key: i3, ...attrs })) });
}
function TablerFilled({ name, size = 20 }) {
  return /* @__PURE__ */ a3("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: TABLER_FILLED[name].map(([tag, attrs], i3) => k(tag, { key: i3, ...attrs })) });
}
function Icon({ children, size = 20 }) {
  return /* @__PURE__ */ a3(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 20 20",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "1.6",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
      children
    }
  );
}
var SearchIcon = () => /* @__PURE__ */ a3(Tabler, { name: "search", size: 18 });
var CloseIcon = () => /* @__PURE__ */ a3(Tabler, { name: "x" });
var CameraIcon = () => /* @__PURE__ */ a3(Tabler, { name: "camera" });
var ExpandIcon = () => /* @__PURE__ */ a3(Tabler, { name: "maximize" });
var CollapseIcon = () => /* @__PURE__ */ a3(Tabler, { name: "minimize" });
var MinusIcon = () => /* @__PURE__ */ a3(Tabler, { name: "minus", size: 18 });
var CheckIcon = () => /* @__PURE__ */ a3(Tabler, { name: "check", size: 16 });
var BellIcon = () => /* @__PURE__ */ a3(Tabler, { name: "bell", size: 18 });
var PlusIcon = () => /* @__PURE__ */ a3(Tabler, { name: "plus", size: 18 });
var ChevronLeftIcon = () => /* @__PURE__ */ a3(Tabler, { name: "chevron-left", size: 18 });
var ChevronRightIcon = () => /* @__PURE__ */ a3(Tabler, { name: "chevron-right", size: 18 });
var ResetIcon = () => /* @__PURE__ */ a3(Tabler, { name: "refresh", size: 18 });
var ToRealtimeIcon = () => /* @__PURE__ */ a3(Tabler, { name: "chevrons-right", size: 18 });
var ChevronDownIcon = () => /* @__PURE__ */ a3(Tabler, { name: "chevron-down", size: 14 });
var CursorIcon = () => /* @__PURE__ */ a3(Tabler, { name: "pointer" });
var TrendLineIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M5 15L15 5" }),
  /* @__PURE__ */ a3("circle", { cx: "5", cy: "15", r: "1.6", fill: "currentColor" }),
  /* @__PURE__ */ a3("circle", { cx: "15", cy: "5", r: "1.6", fill: "currentColor" })
] });
var HorizontalLineIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M3 10h14" }),
  /* @__PURE__ */ a3("circle", { cx: "10", cy: "10", r: "1.6", fill: "currentColor" })
] });
var FibonacciIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M3 3.5h14M3 7.4h14M3 9.9h14M3 12.3h14M3 16.5h14" }),
  /* @__PURE__ */ a3("path", { d: "M4.5 16.5 15.5 3.5", "stroke-dasharray": "1.6 1.8", opacity: "0.7" })
] });
var TrashIcon = () => /* @__PURE__ */ a3(Tabler, { name: "trash" });
var PencilIcon = () => /* @__PURE__ */ a3(Tabler, { name: "pencil" });
var CandlesIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M6.5 3.5v13M13.5 3.5v13" }),
  /* @__PURE__ */ a3("rect", { x: "4.5", y: "6", width: "4", height: "6", rx: "0.8", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "11.5", y: "8", width: "4", height: "5", rx: "0.8" })
] });
var HollowCandlesIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M6.5 3.5v2.5M6.5 12v4.5M13.5 3.5v4.5M13.5 13v3.5" }),
  /* @__PURE__ */ a3("rect", { x: "4.5", y: "6", width: "4", height: "6", rx: "0.8" }),
  /* @__PURE__ */ a3("rect", { x: "11.5", y: "8", width: "4", height: "5", rx: "0.8", fill: "currentColor" })
] });
var HeikinAshiIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M5 4v12M10 3v12M15 5v11" }),
  /* @__PURE__ */ a3("rect", { x: "3.3", y: "7", width: "3.4", height: "5", rx: "0.7", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "8.3", y: "5.5", width: "3.4", height: "6", rx: "0.7", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "13.3", y: "7.5", width: "3.4", height: "5", rx: "0.7" })
] });
var LineChartIcon = () => /* @__PURE__ */ a3(Icon, { children: /* @__PURE__ */ a3("path", { d: "M3 14l4.5-5 3.5 3 6-7" }) });
var OhlcBarsIcon = () => /* @__PURE__ */ a3(Icon, { children: /* @__PURE__ */ a3("path", { d: "M6 4v12M3.5 7H6M6 13h2.5M14 3v13M11.5 12H14M14 6h2.5" }) });
var StepLineIcon = () => /* @__PURE__ */ a3(Icon, { children: /* @__PURE__ */ a3("path", { d: "M3 14h4V9h4v3h3V5h3" }) });
var BaselineIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M3 10h14", "stroke-dasharray": "2 2" }),
  /* @__PURE__ */ a3("path", { d: "M3 12l3.5-5 3.5 3 3-6 4 9" })
] });
var AreaChartIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M3 14l4.5-5 3.5 3 6-7" }),
  /* @__PURE__ */ a3("path", { d: "M3 14l4.5-5 3.5 3 6-7V17H3z", fill: "currentColor", "fill-opacity": "0.25", stroke: "none" })
] });
var VolumeCandlesIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M4.5 4v12M10 3v14M15.5 6v9" }),
  /* @__PURE__ */ a3("rect", { x: "3.6", y: "7", width: "1.8", height: "5", rx: "0.5", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "7", y: "6", width: "6", height: "7", rx: "0.8", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "14", y: "8", width: "3", height: "4", rx: "0.6" })
] });
var FootprintIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M4 3v14" }),
  /* @__PURE__ */ a3("rect", { x: "3.2", y: "6", width: "1.6", height: "7", rx: "0.4", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "7", y: "4", width: "4.5", height: "2.6", rx: "0.5" }),
  /* @__PURE__ */ a3("rect", { x: "12.5", y: "4", width: "4.5", height: "2.6", rx: "0.5", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "7", y: "8.7", width: "4.5", height: "2.6", rx: "0.5", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "12.5", y: "8.7", width: "4.5", height: "2.6", rx: "0.5" }),
  /* @__PURE__ */ a3("rect", { x: "7", y: "13.4", width: "4.5", height: "2.6", rx: "0.5" }),
  /* @__PURE__ */ a3("rect", { x: "12.5", y: "13.4", width: "4.5", height: "2.6", rx: "0.5", fill: "currentColor" })
] });
var RenkoIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("rect", { x: "2.5", y: "11", width: "4", height: "4", rx: "0.5", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "7.5", y: "7", width: "4", height: "4", rx: "0.5", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "12.5", y: "3", width: "4", height: "4", rx: "0.5", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "12.5", y: "7.5", width: "4", height: "4", rx: "0.5" })
] });
var KagiIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M3 15V8h4v5h4V4h5v8" }),
  /* @__PURE__ */ a3("path", { d: "M11 4v5", "stroke-width": "2.8" })
] });
var LineBreakIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("rect", { x: "2.5", y: "11", width: "3.5", height: "5", rx: "0.5", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "6.5", y: "6", width: "3.5", height: "5", rx: "0.5", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "10.5", y: "3", width: "3.5", height: "3", rx: "0.5", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "14.5", y: "3", width: "3.5", height: "9", rx: "0.5" })
] });
var PointFigureIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M3 12l3 3M6 12l-3 3M3 8l3 3M6 8l-3 3M3 4l3 3M6 4l-3 3", "stroke-width": "1.3" }),
  /* @__PURE__ */ a3("circle", { cx: "11", cy: "7.5", r: "1.6" }),
  /* @__PURE__ */ a3("circle", { cx: "11", cy: "11.5", r: "1.6" }),
  /* @__PURE__ */ a3("path", { d: "M14 10l3 3M17 10l-3 3M14 6l3 3M17 6l-3 3", "stroke-width": "1.3" })
] });
var IndicatorIcon = () => /* @__PURE__ */ a3(Tabler, { name: "chart-line" });
var GearIcon = () => /* @__PURE__ */ a3(Tabler, { name: "settings", size: 14 });
var LevelsIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M3 5h9M3 10h14M3 15h11" }),
  /* @__PURE__ */ a3("circle", { cx: "15", cy: "5", r: "1.4" }),
  /* @__PURE__ */ a3("circle", { cx: "17", cy: "15", r: "1.4" })
] });
var SmallPlusIcon = () => /* @__PURE__ */ a3(Tabler, { name: "plus", size: 14 });
var SmallCloseIcon = () => /* @__PURE__ */ a3(Tabler, { name: "x", size: 14 });
var EyeIcon = () => /* @__PURE__ */ a3(Tabler, { name: "eye", size: 14 });
var EyeOffIcon = () => /* @__PURE__ */ a3(Tabler, { name: "eye-off", size: 14 });
var ChevronUpIcon = () => /* @__PURE__ */ a3(Tabler, { name: "chevron-up", size: 14 });
var ToChartIcon = () => /* @__PURE__ */ a3(Tabler, { name: "arrow-bar-to-up", size: 14 });
var ToPaneIcon = () => /* @__PURE__ */ a3(Tabler, { name: "arrow-bar-to-down", size: 14 });
var MagnetIcon = () => /* @__PURE__ */ a3(Tabler, { name: "magnet" });
var FavoritesIcon = () => /* @__PURE__ */ a3(Tabler, { name: "star" });
var StarIcon = ({ filled = false }) => filled ? /* @__PURE__ */ a3(TablerFilled, { name: "star", size: 16 }) : /* @__PURE__ */ a3(Tabler, { name: "star", size: 16 });
var CalendarIcon = () => /* @__PURE__ */ a3(Tabler, { name: "calendar", size: 16 });
var DiceIcon = () => /* @__PURE__ */ a3(Tabler, { name: "dice-3", size: 16 });
var SettingsIcon = () => /* @__PURE__ */ a3(Tabler, { name: "settings" });
var FunnestMark = () => /* @__PURE__ */ a3("svg", { width: "20", height: "20", viewBox: "0 0 32 32", fill: "none", "aria-hidden": "true", children: [
  /* @__PURE__ */ a3("rect", { width: "32", height: "32", rx: "9", fill: "#6C4DFF" }),
  /* @__PURE__ */ a3("path", { d: "M7 13.5C9.5 21.5 17 23.5 23.4 11.2", stroke: "#fff", "stroke-width": "3.2", "stroke-linecap": "round" }),
  /* @__PURE__ */ a3("circle", { cx: "24.6", cy: "8.6", r: "2.9", fill: "#FFD43B" })
] });
var MaximizeIcon = () => /* @__PURE__ */ a3(Tabler, { name: "arrows-maximize", size: 16 });
var MovePaneIcon = () => /* @__PURE__ */ a3(Tabler, { name: "arrows-move", size: 16 });
var RestoreIcon = () => /* @__PURE__ */ a3(Tabler, { name: "arrows-minimize", size: 16 });
var CompareIcon = () => /* @__PURE__ */ a3(Tabler, { name: "arrows-diff" });
var ReplayIcon = () => /* @__PURE__ */ a3(Tabler, { name: "player-skip-back" });
var PlayIcon = () => /* @__PURE__ */ a3(TablerFilled, { name: "player-play", size: 18 });
var PauseIcon = () => /* @__PURE__ */ a3(TablerFilled, { name: "player-pause", size: 18 });
var StepIcon = () => /* @__PURE__ */ a3(Tabler, { name: "player-skip-forward", size: 18 });
var SvgIcon = ({ markup }) => markup.trim().startsWith("<svg") ? /* @__PURE__ */ a3("span", { class: "fnc-svg-icon", dangerouslySetInnerHTML: { __html: markup } }) : /* @__PURE__ */ a3(
  "svg",
  {
    width: 20,
    height: 20,
    viewBox: "0 0 20 20",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "1.6",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "aria-hidden": "true",
    dangerouslySetInnerHTML: { __html: markup }
  }
);
var CornerIcon = () => /* @__PURE__ */ a3("svg", { width: "6", height: "6", viewBox: "0 0 6 6", "aria-hidden": "true", children: /* @__PURE__ */ a3("path", { d: "M6 0v6H0z", fill: "currentColor" }) });
var ToolsIcon = () => /* @__PURE__ */ a3(Tabler, { name: "adjustments-horizontal", size: 18 });
var GripIcon = () => /* @__PURE__ */ a3(Tabler, { name: "grip-vertical" });
var PaletteIcon = () => /* @__PURE__ */ a3(Tabler, { name: "palette" });
var LockIcon = ({ open = false }) => open ? /* @__PURE__ */ a3(Tabler, { name: "lock-open" }) : /* @__PURE__ */ a3(Tabler, { name: "lock" });
var CrossCursorIcon = () => /* @__PURE__ */ a3(Icon, { children: /* @__PURE__ */ a3("path", { d: "M10 3v14M3 10h14" }) });
var DotCursorIcon = () => /* @__PURE__ */ a3(Icon, { children: /* @__PURE__ */ a3("circle", { cx: "10", cy: "10", r: "2.6", fill: "currentColor" }) });
var DemoCursorIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("circle", { cx: "10", cy: "10", r: "6.5", opacity: "0.5" }),
  /* @__PURE__ */ a3("circle", { cx: "10", cy: "10", r: "2.2", fill: "currentColor" })
] });
var EraserIcon = () => /* @__PURE__ */ a3(Tabler, { name: "eraser" });
var KeepDrawingIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M3.5 13.5 11 6l3 3-7.5 7.5H3.5z" }),
  /* @__PURE__ */ a3("path", { d: "M13 3.5a3.5 3.5 0 0 1 3.5 3.5M15 2l1.5 1.5L15 5" })
] });
var DrawingsEyeIcon = ({ off = false }) => off ? /* @__PURE__ */ a3(Tabler, { name: "eye-off" }) : /* @__PURE__ */ a3(Tabler, { name: "eye" });
var TextIcon = () => /* @__PURE__ */ a3(Tabler, { name: "letter-t" });

// src/store.ts
var Store = class {
  constructor(state) {
    this.state = state;
  }
  state;
  listeners = /* @__PURE__ */ new Set();
  get() {
    return this.state;
  }
  set(patch) {
    let changed = false;
    for (const key in patch) {
      if (!Object.is(patch[key], this.state[key])) {
        changed = true;
        break;
      }
    }
    if (!changed) return;
    this.state = { ...this.state, ...patch };
    for (const listener of this.listeners) listener();
  }
  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
};
function useStore(store) {
  const [state, setState] = s2(store.get());
  y2(() => {
    setState(store.get());
    return store.subscribe(() => setState(store.get()));
  }, [store]);
  return state;
}

// src/components/drawing-toolbar.tsx
var BUILTIN_ICONS = {
  trendline: TrendLineIcon,
  horizontal: HorizontalLineIcon,
  fibonacci: FibonacciIcon
};
function ToolIcon({ def, locale }) {
  const Builtin = BUILTIN_ICONS[def.type];
  if (Builtin) return /* @__PURE__ */ a3(Builtin, {});
  if (def.icon) return /* @__PURE__ */ a3(SvgIcon, { markup: def.icon });
  return /* @__PURE__ */ a3("span", { class: "fnc-tool-letter", children: localize(def.name, locale).slice(0, 1) });
}
function toolGroups(defs) {
  const groups = /* @__PURE__ */ new Map();
  for (const def of defs) {
    const key = def.group ?? def.type;
    groups.set(key, [...groups.get(key) ?? [], def]);
  }
  return [...groups];
}
var touchDevice = () => typeof matchMedia === "function" && matchMedia("(hover: none)").matches;
function ToolGroup({
  ctx,
  tools,
  open,
  onOpen,
  onPick
}) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const [chosen, setChosen] = s2(tools[0].type);
  const armed = tools.find((d3) => d3.type === s3.drawingTool);
  const current = armed ?? tools.find((d3) => d3.type === chosen) ?? tools[0];
  const name = localize(current.name, s3.locale);
  const ref = _2(null);
  const [sheet, setSheet] = s2(false);
  const finger = _2(false);
  const menu = useBesideAnchor(open && !sheet, ref);
  const hover = useHoverOpen(open, onOpen, ref);
  y2(() => {
    if (!open) setSheet(false);
  }, [open]);
  const pointer = (e3) => finger.current = e3.pointerType !== "mouse" && touchDevice();
  const openSheet = () => {
    setSheet(true);
    onOpen(true);
  };
  y2(() => {
    if (!open || sheet) return;
    const close = (e3) => !ref.current?.contains(e3.target) && onOpen(false);
    const esc = (e3) => e3.key === "Escape" && onOpen(false);
    document.addEventListener("pointerdown", close, true);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close, true);
      document.removeEventListener("keydown", esc);
    };
  }, [open, sheet]);
  const pick = (def) => {
    setChosen(def.type);
    onOpen(false);
    onPick(def.type);
  };
  return /* @__PURE__ */ a3("div", { class: "fnc-tool-group", ref, "data-open": open, ...tools.length > 1 ? { onPointerEnter: hover.onPointerEnter, onPointerLeave: hover.onPointerLeave } : {}, children: [
    /* @__PURE__ */ a3("button", { class: "fnc-btn", "data-tip": name, "aria-label": name, "aria-pressed": !!armed, onPointerDown: pointer, onClick: () => finger.current && tools.length > 1 ? openSheet() : pick(current), children: /* @__PURE__ */ a3(ToolIcon, { def: current, locale: s3.locale }) }),
    tools.length > 1 && /* @__PURE__ */ a3("button", { class: "fnc-tool-more", "aria-label": `${t3.moreTools}: ${name}`, "aria-haspopup": "menu", "aria-expanded": open, onPointerDown: pointer, onClick: () => finger.current ? openSheet() : hover.toggle(), children: [
      /* @__PURE__ */ a3("span", { class: "fnc-tool-corner", children: /* @__PURE__ */ a3(CornerIcon, {}) }),
      /* @__PURE__ */ a3("span", { class: "fnc-tool-chevron", children: /* @__PURE__ */ a3(ChevronRightIcon, {}) })
    ] }),
    open && sheet && /* @__PURE__ */ a3(ToolSheet, { ctx, label: name, tiles: tools.every((d3) => d3.tile), onClose: () => onOpen(false), children: list() }),
    open && !sheet && /* @__PURE__ */ a3("div", { class: `fnc-menu fnc-tool-menu${tools.every((d3) => d3.tile) ? " is-tiles" : ""}`, role: "menu", ref: menu, children: list() })
  ] });
  function list() {
    return tools.map((def, i3) => {
      const section = def.section && localize(def.section, s3.locale);
      const heading = section && section !== (tools[i3 - 1]?.section && localize(tools[i3 - 1].section, s3.locale));
      if (def.tile) {
        if (tools[i3 - 1]?.tile && !heading) return null;
        const run = [];
        for (let j2 = i3; j2 < tools.length && tools[j2].tile && (j2 === i3 || (tools[j2].section && localize(tools[j2].section, s3.locale)) === section); j2++) run.push(tools[j2]);
        return /* @__PURE__ */ a3($, { children: /* @__PURE__ */ a3("div", { class: `fnc-tool-tiles${i3 > 0 ? " is-after" : ""}`, role: "group", "aria-label": section ?? name, children: run.map((d3) => /* @__PURE__ */ a3("button", { class: "fnc-tool-tile", role: "menuitemradio", "aria-checked": d3.type === current.type, "aria-label": localize(d3.name, s3.locale), onClick: () => pick(d3), children: /* @__PURE__ */ a3(ToolIcon, { def: d3, locale: s3.locale }) })) }) }, def.type);
      }
      return /* @__PURE__ */ a3($, { children: [
        heading && /* @__PURE__ */ a3("div", { class: `fnc-tool-section${i3 > 0 ? " is-after" : ""}`, role: "presentation", children: section }),
        /* @__PURE__ */ a3("div", { class: "fnc-tool-row", children: [
          /* @__PURE__ */ a3("button", { class: "fnc-menu-item", role: "menuitemradio", "aria-checked": def.type === current.type, onClick: () => pick(def), children: [
            /* @__PURE__ */ a3(ToolIcon, { def, locale: s3.locale }),
            /* @__PURE__ */ a3("span", { children: localize(def.name, s3.locale) })
          ] }),
          /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-tool-fav",
              "aria-pressed": s3.favoriteTools.includes(def.type),
              "aria-label": `${s3.favoriteTools.includes(def.type) ? t3.unfavoriteTool : t3.favoriteTool}: ${localize(def.name, s3.locale)}`,
              "data-tip": s3.favoriteTools.includes(def.type) ? t3.unfavoriteTool : t3.favoriteTool,
              onClick: () => ctx.toggleFavoriteTool(def.type),
              children: /* @__PURE__ */ a3(StarIcon, { filled: s3.favoriteTools.includes(def.type) })
            }
          )
        ] })
      ] }, def.type);
    });
  }
}
function ToolSheet({ ctx, label, tiles, onClose, children }) {
  const anchor = _2(null);
  const layer = usePageLayer(anchor, ctx.chart.settings);
  const panel = _2(null);
  const body = _2(null);
  const drag = _2(null);
  const [dy, setDy] = s2(0);
  const [shown, setShown] = s2(false);
  const [leaving, setLeaving] = s2(false);
  y2(() => {
    const frame = requestAnimationFrame(() => setShown(true));
    const esc = (e3) => e3.key === "Escape" && close();
    document.addEventListener("keydown", esc);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", esc);
    };
  }, []);
  const close = () => {
    setLeaving(true);
    setTimeout(onClose, 180);
  };
  const start = (e3, fromList) => {
    if (fromList && (body.current?.scrollTop ?? 0) > 0) return;
    drag.current = { id: e3.pointerId, y0: e3.clientY, t0: performance.now(), dy: 0 };
  };
  const move = (e3) => {
    const d3 = drag.current;
    if (!d3 || d3.id !== e3.pointerId) return;
    d3.dy = Math.max(0, e3.clientY - d3.y0);
    if (d3.dy > 4 && !panel.current?.hasPointerCapture(e3.pointerId)) panel.current?.setPointerCapture(e3.pointerId);
    setDy(d3.dy);
  };
  const end = (e3) => {
    const d3 = drag.current;
    if (!d3 || d3.id !== e3.pointerId) return;
    drag.current = null;
    const speed = d3.dy / Math.max(1, performance.now() - d3.t0);
    if (d3.dy > 90 || d3.dy > 24 && speed > 0.5) close();
    else setDy(0);
  };
  const sheet = /* @__PURE__ */ a3("div", { class: `fnc-sheet-backdrop${shown && !leaving ? " is-shown" : ""}`, onPointerDown: (e3) => e3.target === e3.currentTarget && close(), children: /* @__PURE__ */ a3(
    "div",
    {
      ref: panel,
      class: "fnc-sheet",
      role: "dialog",
      "aria-label": label,
      style: { transform: shown && !leaving ? `translateY(${dy}px)` : "translateY(100%)", transition: drag.current ? "none" : void 0 },
      onPointerMove: move,
      onPointerUp: end,
      onPointerCancel: end,
      children: [
        /* @__PURE__ */ a3("div", { class: "fnc-sheet-grip", onPointerDown: (e3) => start(e3, false), children: /* @__PURE__ */ a3("span", {}) }),
        /* @__PURE__ */ a3("div", { ref: body, class: `fnc-sheet-body fnc-tool-menu${tiles ? " is-tiles" : ""}`, role: "menu", onPointerDown: (e3) => start(e3, true), children })
      ]
    }
  ) });
  return /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3("span", { ref: anchor, hidden: true }),
    layer && U(sheet, layer)
  ] });
}
var CURSORS = [
  { mode: "cross", label: "cursorCross", Icon: CrossCursorIcon },
  { mode: "dot", label: "cursorDot", Icon: DotCursorIcon },
  { mode: "arrow", label: "cursorArrow", Icon: CursorIcon },
  { mode: "demo", label: "cursorDemo", Icon: DemoCursorIcon },
  { mode: "eraser", label: "cursorEraser", Icon: EraserIcon }
];
function CursorGroup({ ctx, open, onOpen, onPick }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const ref = _2(null);
  const menu = useBesideAnchor(open, ref);
  const hover = useHoverOpen(open, onOpen, ref);
  const cursors = [
    ...CURSORS.map((c3) => ({ mode: c3.mode, name: t3[c3.label], Icon: c3.Icon })),
    ...ctx.chart.cursorDefinitions().map((c3) => ({ mode: c3.mode, name: localize(c3.name, s3.locale), Icon: () => /* @__PURE__ */ a3(SvgIcon, { markup: c3.icon }) }))
  ];
  const current = cursors.find((c3) => c3.mode === s3.cursorMode) ?? cursors[0];
  y2(() => {
    if (!open) return;
    const close = (e3) => !ref.current?.contains(e3.target) && onOpen(false);
    const esc = (e3) => e3.key === "Escape" && onOpen(false);
    document.addEventListener("pointerdown", close, true);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close, true);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  const name = `${t3.cursor}: ${current.name}`;
  return /* @__PURE__ */ a3("div", { class: "fnc-tool-group", ref, "data-open": open, onPointerEnter: hover.onPointerEnter, onPointerLeave: hover.onPointerLeave, children: [
    /* @__PURE__ */ a3("button", { class: "fnc-btn", "data-tip": name, "aria-label": name, "aria-pressed": s3.drawingTool === null, onClick: onPick, children: /* @__PURE__ */ a3(current.Icon, {}) }),
    /* @__PURE__ */ a3("button", { class: "fnc-tool-more", "aria-label": `${t3.cursorModes}: ${current.name}`, "aria-haspopup": "menu", "aria-expanded": open, onClick: hover.toggle, children: [
      /* @__PURE__ */ a3("span", { class: "fnc-tool-corner", children: /* @__PURE__ */ a3(CornerIcon, {}) }),
      /* @__PURE__ */ a3("span", { class: "fnc-tool-chevron", children: /* @__PURE__ */ a3(ChevronRightIcon, {}) })
    ] }),
    open && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-tool-menu", role: "menu", ref: menu, children: [
      /* @__PURE__ */ a3("div", { class: "fnc-tool-section", role: "presentation", children: t3.cursorModes }),
      cursors.map((c3) => /* @__PURE__ */ a3(
        "button",
        {
          class: "fnc-menu-item",
          role: "menuitemradio",
          "aria-checked": c3.mode === current.mode,
          onClick: () => {
            ctx.setCursorMode(c3.mode);
            onOpen(false);
            onPick();
          },
          children: [
            /* @__PURE__ */ a3(c3.Icon, {}),
            /* @__PURE__ */ a3("span", { children: c3.name })
          ]
        },
        c3.mode
      ))
    ] })
  ] });
}
function MagnetGroup({ ctx, open, onOpen }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const ref = _2(null);
  const menu = useBesideAnchor(open, ref);
  const hover = useHoverOpen(open, onOpen, ref);
  y2(() => {
    if (!open) return;
    const close = (e3) => !ref.current?.contains(e3.target) && onOpen(false);
    const esc = (e3) => e3.key === "Escape" && onOpen(false);
    document.addEventListener("pointerdown", close, true);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close, true);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  const strengths = [
    { mode: "weak", label: t3.magnetWeak, sub: t3.magnetWeakSub },
    { mode: "strong", label: t3.magnetStrong, sub: t3.magnetStrongSub }
  ];
  const now = strengths.find((x3) => x3.mode === (s3.magnet ? s3.magnetMode : s3.magnetStrength));
  const name = s3.magnet ? `${t3.magnet}: ${now.label}` : t3.magnet;
  return /* @__PURE__ */ a3("div", { class: "fnc-tool-group", ref, "data-open": open, onPointerEnter: hover.onPointerEnter, onPointerLeave: hover.onPointerLeave, children: [
    /* @__PURE__ */ a3("button", { class: "fnc-btn", "data-tip": name, "aria-label": name, "aria-pressed": s3.magnet, "data-magnet": s3.magnet ? s3.magnetMode : "off", onClick: () => ctx.setMagnetMode(s3.magnet ? "off" : s3.magnetStrength), children: /* @__PURE__ */ a3(MagnetIcon, {}) }),
    /* @__PURE__ */ a3("button", { class: "fnc-tool-more", "aria-label": `${t3.magnetModes}: ${now.label}`, "aria-haspopup": "menu", "aria-expanded": open, onClick: hover.toggle, children: [
      /* @__PURE__ */ a3("span", { class: "fnc-tool-corner", children: /* @__PURE__ */ a3(CornerIcon, {}) }),
      /* @__PURE__ */ a3("span", { class: "fnc-tool-chevron", children: /* @__PURE__ */ a3(ChevronRightIcon, {}) })
    ] }),
    open && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-tool-menu fnc-magnet-menu", role: "menu", ref: menu, children: [
      /* @__PURE__ */ a3("div", { class: "fnc-tool-section", role: "presentation", children: t3.magnetModes }),
      strengths.map((x3) => /* @__PURE__ */ a3(
        "button",
        {
          class: "fnc-menu-item fnc-magnet-item",
          role: "menuitemradio",
          "aria-checked": s3.magnet && s3.magnetMode === x3.mode,
          onClick: () => {
            ctx.setMagnetMode(x3.mode);
            onOpen(false);
          },
          children: [
            /* @__PURE__ */ a3(MagnetIcon, {}),
            /* @__PURE__ */ a3("span", { children: [
              /* @__PURE__ */ a3("b", { children: x3.label }),
              /* @__PURE__ */ a3("small", { children: x3.sub })
            ] })
          ]
        },
        x3.mode
      ))
    ] })
  ] });
}
function FavoritesGroup({
  ctx,
  favorites,
  open,
  onOpen,
  onPick,
  barShown,
  onBarShown
}) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const ref = _2(null);
  const menu = useBesideAnchor(open, ref);
  const hover = useHoverOpen(open, onOpen, ref);
  y2(() => {
    if (!open) return;
    const close = (e3) => !ref.current?.contains(e3.target) && onOpen(false);
    const esc = (e3) => e3.key === "Escape" && onOpen(false);
    document.addEventListener("pointerdown", close, true);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close, true);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  const shown = barShown && favorites.length > 0;
  const tip = favorites.length === 0 ? t3.favorites : shown ? t3.favoritesBarHide : t3.favoritesBarShow;
  return /* @__PURE__ */ a3("div", { class: "fnc-tool-group", ref, "data-open": open, onPointerEnter: hover.onPointerEnter, onPointerLeave: hover.onPointerLeave, children: [
    /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-btn fnc-fav-group",
        "data-tip": tip,
        "aria-label": tip,
        "aria-pressed": shown,
        onClick: () => {
          if (favorites.length === 0) return hover.toggle();
          onOpen(false);
          onBarShown(!shown);
        },
        children: /* @__PURE__ */ a3(FavoritesIcon, {})
      }
    ),
    /* @__PURE__ */ a3("button", { class: "fnc-tool-more", "aria-label": `${t3.moreTools}: ${t3.favorites}`, "aria-haspopup": "menu", "aria-expanded": open, onClick: hover.toggle, children: [
      /* @__PURE__ */ a3("span", { class: "fnc-tool-corner", children: /* @__PURE__ */ a3(CornerIcon, {}) }),
      /* @__PURE__ */ a3("span", { class: "fnc-tool-chevron", children: /* @__PURE__ */ a3(ChevronRightIcon, {}) })
    ] }),
    open && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-tool-menu fnc-fav-menu", role: "menu", ref: menu, children: [
      /* @__PURE__ */ a3("div", { class: "fnc-tool-section", role: "presentation", children: t3.favorites }),
      favorites.length === 0 && /* @__PURE__ */ a3("p", { class: "fnc-fav-empty", children: t3.favoritesEmpty }),
      favorites.map((def) => /* @__PURE__ */ a3("div", { class: "fnc-tool-row", children: [
        /* @__PURE__ */ a3(
          "button",
          {
            class: "fnc-menu-item",
            role: "menuitemradio",
            "aria-checked": s3.drawingTool === def.type,
            onClick: () => {
              onOpen(false);
              onPick(def.type);
            },
            children: [
              /* @__PURE__ */ a3(ToolIcon, { def, locale: s3.locale }),
              /* @__PURE__ */ a3("span", { children: localize(def.name, s3.locale) })
            ]
          }
        ),
        /* @__PURE__ */ a3("button", { class: "fnc-tool-fav", "aria-pressed": true, "aria-label": `${t3.unfavoriteTool}: ${localize(def.name, s3.locale)}`, "data-tip": t3.unfavoriteTool, onClick: () => ctx.toggleFavoriteTool(def.type), children: /* @__PURE__ */ a3(StarIcon, { filled: true }) })
      ] }, def.type))
    ] })
  ] });
}
var FAVBAR_KEY = "fnc-favbar";
function FavoritesBar({
  ctx,
  host,
  favorites,
  at,
  onMove,
  onHide,
  onPick
}) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const bar = _2(null);
  const [dragAt, setDragAt] = s2(null);
  const frame = () => {
    const area = host.querySelector(".fnc-grid") ?? host;
    const a4 = area.getBoundingClientRect();
    const b = host.getBoundingClientRect();
    return [a4.left - b.left, a4.top - b.top, a4.width, a4.height];
  };
  const [room, setRoom] = s2(frame);
  d2(() => {
    const ro = new ResizeObserver(() => setRoom(frame()));
    ro.observe(host);
    const area = host.querySelector(".fnc-grid");
    if (area) ro.observe(area);
    return () => ro.disconnect();
  }, [host]);
  const [size, setSize] = s2(null);
  d2(() => {
    const el = bar.current;
    if (el && (el.offsetWidth !== size?.[0] || el.offsetHeight !== size?.[1])) setSize([el.offsetWidth, el.offsetHeight]);
  });
  const clamp2 = ([x3, y3]) => {
    const [rx, ry, rw, rh] = room;
    const [w2, h3] = size ?? [0, 0];
    return [Math.round(Math.min(Math.max(rx, x3), rx + Math.max(0, rw - w2))), Math.round(Math.min(Math.max(ry, y3), ry + Math.max(0, rh - h3)))];
  };
  const home = () => [room[0] + (room[2] - (size?.[0] ?? 0)) / 2, room[1] + room[3] - (size?.[1] ?? 0) - 72];
  const place = dragAt ?? (size ? clamp2(at ?? home()) : null);
  const startMove = (e3) => {
    e3.preventDefault();
    const el = bar.current;
    if (!el) return;
    const box = host.getBoundingClientRect();
    const own = el.getBoundingClientRect();
    const from = [own.left - box.left, own.top - box.top];
    const start = [e3.clientX, e3.clientY];
    const next = (ev) => clamp2([from[0] + ev.clientX - start[0], from[1] + ev.clientY - start[1]]);
    const move = (ev) => setDragAt(next(ev));
    const up = (ev) => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", up);
      document.removeEventListener("pointercancel", up);
      setDragAt(null);
      onMove(next(ev));
    };
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", up);
    document.addEventListener("pointercancel", up);
  };
  return U(
    /* @__PURE__ */ a3(
      "div",
      {
        ref: bar,
        class: "fnc-favbar",
        role: "toolbar",
        "aria-label": t3.favorites,
        style: place ? { left: `${place[0]}px`, top: `${place[1]}px` } : { visibility: "hidden" },
        children: [
          /* @__PURE__ */ a3("button", { class: "fnc-btn fnc-favbar-grip", "data-tip": t3.moveBar, "aria-label": t3.moveBar, onPointerDown: startMove, onDblClick: () => onMove(void 0), children: /* @__PURE__ */ a3(GripIcon, {}) }),
          favorites.map((def) => /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-btn",
              "data-tip": localize(def.name, s3.locale),
              "aria-label": localize(def.name, s3.locale),
              "aria-pressed": s3.drawingTool === def.type,
              onClick: () => onPick(s3.drawingTool === def.type ? null : def.type),
              children: /* @__PURE__ */ a3(ToolIcon, { def, locale: s3.locale })
            },
            def.type
          )),
          /* @__PURE__ */ a3("button", { class: "fnc-btn fnc-favbar-hide", "data-tip": t3.favoritesBarHide, "aria-label": t3.favoritesBarHide, onClick: onHide, children: /* @__PURE__ */ a3(SmallCloseIcon, {}) })
        ]
      }
    ),
    host
  );
}
function DrawingToolbar({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const [openGroup, setOpenGroup] = s2(null);
  const barRef = _2(null);
  const [more, setMore] = s2({ up: false, down: false });
  const checkMore = () => {
    const el = barRef.current;
    if (!el) return;
    const scrolls = el.dataset.fit === "scroll";
    const next = { up: scrolls && el.scrollTop > 2, down: scrolls && el.scrollTop + el.clientHeight < el.scrollHeight - 2 };
    setMore((m3) => m3.up === next.up && m3.down === next.down ? m3 : next);
  };
  d2(() => {
    const el = barRef.current;
    if (!el) return;
    const fit2 = () => {
      el.removeAttribute("data-fit");
      if (el.scrollHeight > el.clientHeight) {
        el.dataset.fit = "compact";
        if (el.scrollHeight > el.clientHeight) el.dataset.fit = "scroll";
      }
      checkMore();
    };
    fit2();
    const ro = new ResizeObserver(fit2);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const scrollBar = (by) => barRef.current?.scrollBy({ top: by, behavior: "smooth" });
  d2(() => {
    const host = barRef.current?.parentElement;
    if (!host) return;
    host.setAttribute("data-collapsed", String(s3.drawbarCollapsed));
    if (host.hasAttribute("data-fold-ready")) return;
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => host.setAttribute("data-fold-ready", "")));
    return () => cancelAnimationFrame(frame);
  }, [s3.drawbarCollapsed]);
  const defs = ctx.chart.drawingDefinitions();
  const groups = toolGroups(defs);
  const favorites = s3.favoriteTools.map((type) => defs.find((d3) => d3.type === type)).filter((d3) => !!d3);
  const [favbar, setFavbarState] = s2(() => readJson(FAVBAR_KEY, { shown: false }));
  const setFavbar = (next) => {
    setFavbarState(next);
    writeJson(FAVBAR_KEY, next);
  };
  const [body, setBody] = s2(null);
  d2(() => setBody(barRef.current?.closest(".fnc-body") ?? null), []);
  const allLocked = s3.drawingsLocked;
  const lockAll = () => ctx.chart.setDrawings(ctx.chart.getDrawings().map((d3) => ({ ...d3, style: { ...d3.style, locked: !allLocked } })));
  const pick = (tool) => {
    ctx.chart.setDrawingTool(tool);
    if (tool && ctx.store.get().drawbarOpen) ctx.store.set({ drawbarOpen: false });
  };
  return /* @__PURE__ */ a3($, { children: [
    s3.drawbarCollapsed && /* @__PURE__ */ a3("button", { class: "fnc-drawbar-tab", "aria-label": t3.expandDrawbar, "data-tip": t3.expandDrawbar, onClick: () => ctx.setDrawbarCollapsed(false), children: /* @__PURE__ */ a3(ChevronRightIcon, {}) }),
    /* @__PURE__ */ a3(
      "div",
      {
        ref: barRef,
        class: "fnc-drawbar",
        role: "toolbar",
        "aria-label": t3.drawingTools,
        "aria-orientation": "vertical",
        "data-open": s3.drawbarOpen,
        "data-collapsed": s3.drawbarCollapsed,
        onScroll: checkMore,
        children: [
          more.up && /* @__PURE__ */ a3("button", { class: "fnc-drawbar-more is-up", "aria-label": t3.moreToolsUp, onClick: () => scrollBar(-160), children: /* @__PURE__ */ a3(ChevronUpIcon, {}) }),
          /* @__PURE__ */ a3(CursorGroup, { ctx, open: openGroup === "__cursor", onOpen: (open) => setOpenGroup((cur) => open ? "__cursor" : cur === "__cursor" ? null : cur), onPick: () => pick(null) }),
          /* @__PURE__ */ a3(
            FavoritesGroup,
            {
              ctx,
              favorites,
              open: openGroup === "__favorites",
              onOpen: (open) => setOpenGroup((cur) => open ? "__favorites" : cur === "__favorites" ? null : cur),
              onPick: pick,
              barShown: favbar.shown,
              onBarShown: (shown) => setFavbar({ ...favbar, shown })
            }
          ),
          /* @__PURE__ */ a3("div", { class: "fnc-hsep" }),
          groups.map(([key, tools]) => /* @__PURE__ */ a3(
            ToolGroup,
            {
              ctx,
              tools,
              open: openGroup === key,
              onOpen: (open) => setOpenGroup((cur) => open ? key : cur === key ? null : cur),
              onPick: pick
            },
            key
          )),
          /* @__PURE__ */ a3("div", { class: "fnc-hsep" }),
          /* @__PURE__ */ a3(MagnetGroup, { ctx, open: openGroup === "__magnet", onOpen: (open) => setOpenGroup((cur) => open ? "__magnet" : cur === "__magnet" ? null : cur) }),
          /* @__PURE__ */ a3("button", { class: "fnc-btn", "data-tip": t3.keepDrawing, "aria-label": t3.keepDrawing, "aria-pressed": s3.keepDrawing, onClick: () => ctx.setKeepDrawing(!s3.keepDrawing), children: /* @__PURE__ */ a3(KeepDrawingIcon, {}) }),
          /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-btn",
              "data-tip": allLocked ? t3.unlockAll : t3.lockAll,
              "aria-label": allLocked ? t3.unlockAll : t3.lockAll,
              "aria-pressed": allLocked,
              disabled: s3.drawingCount === 0,
              onClick: lockAll,
              children: /* @__PURE__ */ a3(LockIcon, { open: !allLocked })
            }
          ),
          /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-btn",
              "data-tip": s3.drawingsHidden ? t3.showAll : t3.hideAll,
              "aria-label": s3.drawingsHidden ? t3.showAll : t3.hideAll,
              "aria-pressed": s3.drawingsHidden,
              disabled: s3.drawingCount === 0 && !s3.drawingsHidden,
              onClick: () => ctx.setDrawingsHidden(!s3.drawingsHidden),
              children: /* @__PURE__ */ a3(DrawingsEyeIcon, { off: s3.drawingsHidden })
            }
          ),
          /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-btn",
              "data-tip": t3.removeAll,
              "aria-label": t3.removeAll,
              disabled: s3.drawingCount === 0,
              onClick: () => ctx.chart.clearDrawings(),
              children: /* @__PURE__ */ a3(TrashIcon, {})
            }
          ),
          /* @__PURE__ */ a3("span", { class: "fnc-spacer" }),
          /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-btn fnc-drawbar-collapse",
              "data-tip": t3.collapseDrawbar,
              "aria-label": t3.collapseDrawbar,
              onClick: () => ctx.setDrawbarCollapsed(true),
              children: /* @__PURE__ */ a3(ChevronLeftIcon, {})
            }
          ),
          more.down && /* @__PURE__ */ a3("button", { class: "fnc-drawbar-more is-down", "aria-label": t3.moreToolsDown, onClick: () => scrollBar(160), children: /* @__PURE__ */ a3(ChevronDownIcon, {}) })
        ]
      }
    ),
    body && favbar.shown && favorites.length > 0 && /* @__PURE__ */ a3(
      FavoritesBar,
      {
        ctx,
        host: body,
        favorites,
        at: favbar.at,
        onMove: (at) => setFavbar(at ? { ...favbar, at } : { shown: favbar.shown }),
        onHide: () => setFavbar({ ...favbar, shown: false }),
        onPick: pick
      }
    )
  ] });
}
var SWATCHES = ["#3182F6", "#F04452", "#12B886", "#FF9F0A", "#7048E8"];
var MOD = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform) ? "\u2318" : "Ctrl+";
var WIDTHS = [1, 2, 3, 4];
var FONT_SIZES = [10, 12, 14, 16, 20, 24, 32];
var DASH_ORDER = ["solid", "dashed", "dotted"];
var POS_KEY = "fnc-selbar-pos";
var LIFT_KEY = "fnc-selbar-lift";
var SHIFT_KEY = "fnc-selbar-shift";
var TEMPLATES_KEY = "fnc-drawing-templates";
var TEMPLATES_MAX = 20;
var lookOf = (style) => {
  const { width, dash, fontSize, colors, levels, options } = style;
  return {
    ...width ? { width } : {},
    ...dash ? { dash } : {},
    ...fontSize ? { fontSize } : {},
    ...colors ? { colors: { ...colors } } : {},
    ...levels ? { levels: levels.map((l3) => ({ ...l3 })) } : {},
    ...options ? { options: { ...options } } : {}
  };
};
var readJson = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
var writeJson = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
  }
};
function DashGlyph({ dash, width = 2 }) {
  const pattern = dash === "dashed" ? "4 3" : dash === "dotted" ? "1 3" : void 0;
  return /* @__PURE__ */ a3("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", "stroke-width": width, "stroke-linecap": "round", "aria-hidden": "true", children: /* @__PURE__ */ a3("path", { d: "M3 10h14", "stroke-dasharray": pattern }) });
}
function MoreIcon() {
  return /* @__PURE__ */ a3("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "currentColor", "aria-hidden": "true", children: [
    /* @__PURE__ */ a3("circle", { cx: "4.5", cy: "10", r: "1.5" }),
    /* @__PURE__ */ a3("circle", { cx: "10", cy: "10", r: "1.5" }),
    /* @__PURE__ */ a3("circle", { cx: "15.5", cy: "10", r: "1.5" })
  ] });
}
function DrawingCoords({ ctx, drawing, t: t3 }) {
  const tz = ctx.chart.timeZone;
  const toLocal = (time) => new Date(time + timeZoneOffset(time, tz)).toISOString().slice(0, 16);
  const fromLocal = (text) => {
    const asUtc = Date.parse(`${text}:00Z`);
    if (!Number.isFinite(asUtc)) return null;
    const guess = asUtc - timeZoneOffset(asUtc, tz);
    return asUtc - timeZoneOffset(guess, tz);
  };
  const setPoint = (i3, patch) => ctx.chart.updateDrawing(drawing.id, { points: drawing.points.map((p3, j2) => j2 === i3 ? { ...p3, ...patch } : p3) });
  return /* @__PURE__ */ a3("div", { class: "fnc-coords", children: drawing.points.map((p3, i3) => /* @__PURE__ */ a3("div", { class: "fnc-coord-row", children: [
    /* @__PURE__ */ a3("span", { class: "fnc-coord-name", children: drawing.points.length > 1 ? `${t3.point} ${i3 + 1}` : t3.point }),
    /* @__PURE__ */ a3(
      "input",
      {
        class: "fnc-input fnc-coord-price",
        type: "number",
        step: "any",
        defaultValue: String(p3.price),
        "aria-label": `${t3.point} ${i3 + 1} ${t3.price}`,
        onChange: (e3) => {
          const v3 = Number(e3.target.value);
          if (Number.isFinite(v3)) setPoint(i3, { price: v3 });
        }
      }
    ),
    /* @__PURE__ */ a3(
      "input",
      {
        class: "fnc-input fnc-coord-time",
        type: "datetime-local",
        defaultValue: toLocal(p3.time),
        "aria-label": `${t3.point} ${i3 + 1} ${t3.time}`,
        onChange: (e3) => {
          const time = fromLocal(e3.target.value);
          if (time !== null) setPoint(i3, { time });
        }
      }
    )
  ] }, `${drawing.id}:${i3}:${p3.time}:${p3.price}`)) });
}
function SelectionBar({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const d3 = s3.selection;
  const [offset, setOffset] = s2(() => readJson(POS_KEY, [0, 0]));
  const [lift, setLift] = s2(() => readJson(LIFT_KEY, 0));
  const [shift, setShift] = s2(() => readJson(SHIFT_KEY, 0));
  const [menu, setMenu] = s2(null);
  const [sheet, setSheet] = s2(false);
  const [settingsTab, setSettingsTab] = s2("options");
  const selectedId = d3?.id ?? null;
  const openedFor = _2(null);
  y2(() => {
    const keep = openedFor.current !== null && openedFor.current === selectedId;
    openedFor.current = null;
    if (keep) return;
    setMenu(null);
    setSheet(false);
    setNaming(null);
  }, [selectedId]);
  y2(
    () => ctx.chart.on("drawingDoubleClick", (picked) => {
      openedFor.current = picked.id;
      if (touchDevice()) {
        setMenu(null);
        setSheet(true);
        return;
      }
      const def2 = ctx.chart.drawingDefinitions().find((x3) => x3.type === picked.type);
      setSettingsTab(def2?.options?.length ? "options" : "coords");
      setMenu("options");
    }),
    [ctx.chart]
  );
  const [templates, setTemplates] = s2(() => readJson(TEMPLATES_KEY, {}));
  const [naming, setNaming] = s2(null);
  const bar = _2(null);
  d2(() => {
    const pop = bar.current?.querySelector(".fnc-selbar-pop");
    if (!pop || !bar.current) return;
    pop.style.maxHeight = "";
    pop.style.top = "";
    pop.style.bottom = "";
    const host = ctx.root.getBoundingClientRect();
    let r3 = pop.getBoundingClientRect();
    const b = bar.current.getBoundingClientRect();
    let up = r3.bottom <= b.top + 1;
    if (up && r3.height > r3.bottom - Math.max(host.top, 0) - 8 && Math.min(host.bottom, innerHeight) - b.bottom > b.top - Math.max(host.top, 0)) {
      pop.style.top = "calc(100% + 6px)";
      pop.style.bottom = "auto";
      r3 = pop.getBoundingClientRect();
      up = false;
    }
    const room = up ? r3.bottom - Math.max(host.top, 0) - 8 : Math.min(host.bottom, innerHeight) - r3.top - 8;
    if (r3.height > room) {
      pop.style.maxHeight = `${Math.max(120, Math.floor(room))}px`;
      pop.style.overflowY = "auto";
    }
  }, [menu]);
  d2(() => {
    const el = bar.current;
    if (!el || !lift && !shift) return;
    const host = ctx.root.getBoundingClientRect();
    const r3 = el.getBoundingClientRect();
    const over = Math.max(host.top, 0) + 8 - r3.top;
    if (lift && over > 0) setLift(Math.max(0, lift - Math.ceil(over)));
    if (shift > 0 && r3.right > host.right - 4) setShift(Math.max(0, shift - Math.ceil(r3.right - host.right + 4)));
    if (shift < 0 && r3.left < host.left + 4) setShift(Math.min(0, shift + Math.ceil(host.left + 4 - r3.left)));
  });
  if (!d3 || s3.layout.plotWidth <= 0) return null;
  const def = ctx.chart.drawingDefinitions().find((x3) => x3.type === d3.type);
  const style = d3.style ?? {};
  const setStyle = (patch) => ctx.chart.updateDrawing(d3.id, { style: { ...style, ...patch } });
  const setStyleRaw = (next) => ctx.chart.updateDrawing(d3.id, { style: next });
  const current = d3.color ?? SWATCHES[0];
  const pickColor = (color) => {
    if (def?.levels) {
      const { colors: _drop, ...rest } = style;
      ctx.chart.updateDrawing(d3.id, { color, style: { ...rest, levels: drawingLevels(def, d3).map((l3) => ({ ...l3, color })) } });
    } else if (style.colors || style.levels?.some((l3) => l3.color)) {
      const { colors: _drop, ...rest } = style;
      const levels = rest.levels?.map(({ color: _c, ...l3 }) => l3);
      ctx.chart.updateDrawing(d3.id, { color, style: { ...rest, ...levels ? { levels } : {} } });
    } else ctx.chart.updateDrawing(d3.id, { color });
  };
  const slots = def?.levels ? [] : def?.colors ?? [];
  const levelRows = def?.levels ? drawingLevels(def, d3) : [];
  const setLevels = (next) => {
    const { colors: _drop, ...rest } = style;
    setStyleRaw({ ...rest, levels: next });
  };
  const resetLevels = () => {
    const { colors: _c, levels: _l, ...rest } = style;
    setStyleRaw(rest);
  };
  const slotColor = (key, fallback) => style.colors?.[key] ?? d3.color ?? fallback;
  const locked = !!style.locked;
  const dash = style.dash ?? "solid";
  const mine = templates[d3.type] ?? [];
  const keepTemplates = (next) => {
    const all = { ...templates, [d3.type]: next };
    if (!next.length) delete all[d3.type];
    setTemplates(all);
    writeJson(TEMPLATES_KEY, all);
  };
  const saveTemplate = () => {
    const name = (naming ?? "").trim().slice(0, 30);
    if (!name) return setNaming(null);
    keepTemplates([{ name, ...d3.color ? { color: d3.color } : {}, style: lookOf(style) }, ...mine.filter((x3) => x3.name !== name)].slice(0, TEMPLATES_MAX));
    setNaming(null);
    setMenu(null);
  };
  const resetLook = () => {
    const { text, locked: lock, hidden, intervals } = style;
    ctx.chart.updateDrawing(d3.id, {
      color: null,
      style: { ...text !== void 0 ? { text } : {}, ...lock ? { locked: lock } : {}, ...hidden ? { hidden } : {}, ...intervals ? { intervals } : {} }
    });
    setMenu(null);
  };
  const applyTemplate = (tpl) => {
    const { text, locked: lock, hidden } = style;
    ctx.chart.updateDrawing(d3.id, {
      ...tpl.color ? { color: tpl.color } : {},
      style: { ...tpl.style, ...text !== void 0 ? { text } : {}, ...lock ? { locked: lock } : {}, ...hidden ? { hidden } : {} }
    });
    setMenu(null);
  };
  const actions = ctx.drawingActions?.(d3, ctx.chart) ?? [];
  const startMove = (e3) => {
    e3.preventDefault();
    const el = bar.current;
    if (el && getComputedStyle(el).getPropertyValue("--fnc-selbar-dock").trim() === "bottom") {
      const x0 = e3.clientX;
      const y0 = e3.clientY;
      const from2 = lift;
      const fromX = shift;
      const host = ctx.root.getBoundingClientRect();
      const r3 = el.getBoundingClientRect();
      const top = r3.top + from2 - Math.max(host.top, 0) - 8;
      const minX = fromX - Math.max(0, r3.left - host.left - 4);
      const maxX = fromX + Math.max(0, host.right - 4 - r3.right);
      const at = (ev) => Math.round(Math.min(Math.max(0, from2 + y0 - ev.clientY), Math.max(0, top)));
      const atX = (ev) => Math.round(Math.min(Math.max(minX, fromX + ev.clientX - x0), maxX));
      const move2 = (ev) => {
        setLift(at(ev));
        setShift(atX(ev));
      };
      const up2 = (ev) => {
        document.removeEventListener("pointermove", move2);
        document.removeEventListener("pointerup", up2);
        document.removeEventListener("pointercancel", up2);
        const next = at(ev);
        const nextX = atX(ev);
        setLift(next);
        setShift(nextX);
        writeJson(LIFT_KEY, next);
        writeJson(SHIFT_KEY, nextX);
      };
      document.addEventListener("pointermove", move2);
      document.addEventListener("pointerup", up2);
      document.addEventListener("pointercancel", up2);
      return;
    }
    const start = [e3.clientX, e3.clientY];
    const from = offset;
    const move = (ev) => setOffset([from[0] + ev.clientX - start[0], from[1] + ev.clientY - start[1]]);
    const up = (ev) => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", up);
      const next = [from[0] + ev.clientX - start[0], from[1] + ev.clientY - start[1]];
      setOffset(next);
      writeJson(POS_KEY, next);
    };
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", up);
  };
  const phone = touchDevice();
  const hasOptions = !!def?.options && def.options.length > 0;
  const settingsTabs = [
    ...hasOptions ? [["options", t3.drawingOptions]] : [],
    ["coords", t3.coordinates],
    ["visibility", t3.tabVisibility]
  ];
  const widthIndex = Math.max(0, WIDTHS.indexOf(style.width ?? 2));
  const fontIndex = Math.max(0, FONT_SIZES.indexOf(style.fontSize ?? 14));
  const colorsBody = () => /* @__PURE__ */ a3($, { children: [
    slots.map((slot) => {
      const c3 = slotColor(slot.key, slot.color);
      return /* @__PURE__ */ a3("div", { class: "fnc-menu-item fnc-part", children: [
        /* @__PURE__ */ a3(ColorPicker, { class: "fnc-swatch", style: { background: c3 }, value: c3, label: `${localize(slot.name, s3.locale)} ${t3.color}`, t: t3, onPick: (color) => setStyle({ colors: { ...style.colors, [slot.key]: color } }) }),
        /* @__PURE__ */ a3("span", { children: localize(slot.name, s3.locale) })
      ] });
    }),
    /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-menu-item fnc-part-reset",
        role: "menuitem",
        onClick: () => {
          const { colors: _drop, ...rest } = style;
          ctx.chart.updateDrawing(d3.id, { style: rest });
          setMenu(null);
        },
        children: t3.resetColors
      }
    )
  ] });
  const optionsBody = () => /* @__PURE__ */ a3($, { children: [
    (def?.options ?? []).map((o4) => {
      const value = drawingOption(def, d3, o4.key);
      const set = (v3) => setStyle({ options: { ...style.options, [o4.key]: v3 } });
      if (o4.kind === "toggle")
        return /* @__PURE__ */ a3("label", { class: "fnc-menu-item fnc-option-row", children: [
          /* @__PURE__ */ a3("input", { type: "checkbox", checked: value === true, onChange: (e3) => set(e3.target.checked) }),
          /* @__PURE__ */ a3("span", { children: localize(o4.label, s3.locale) })
        ] });
      if (o4.kind === "choice")
        return /* @__PURE__ */ a3("label", { class: "fnc-option-row fnc-option-field", children: [
          /* @__PURE__ */ a3("span", { children: localize(o4.label, s3.locale) }),
          /* @__PURE__ */ a3("select", { class: "fnc-select", value: String(value), onChange: (e3) => set(e3.target.value), children: o4.choices?.map((c3) => /* @__PURE__ */ a3("option", { value: c3.value, children: localize(c3.label, s3.locale) })) })
        ] });
      return /* @__PURE__ */ a3("label", { class: "fnc-option-row fnc-option-field", children: [
        /* @__PURE__ */ a3("span", { children: localize(o4.label, s3.locale) }),
        /* @__PURE__ */ a3(
          "input",
          {
            class: "fnc-input fnc-option-number",
            type: "number",
            step: o4.step ?? "any",
            min: o4.min,
            max: o4.max,
            defaultValue: String(value),
            onChange: (e3) => {
              const v3 = Number(e3.target.value);
              if (Number.isFinite(v3)) set(v3);
            }
          }
        ),
        o4.unit && /* @__PURE__ */ a3("span", { class: "fnc-option-unit", children: o4.unit })
      ] }, `${o4.key}:${String(value)}`);
    }),
    /* @__PURE__ */ a3("div", { class: "fnc-menu-sep" }),
    /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-menu-item",
        role: "menuitem",
        onClick: () => {
          const { options: _drop, ...rest } = style;
          setStyleRaw(rest);
        },
        children: t3.resetOptions
      }
    )
  ] });
  const levelsBody = () => /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3("div", { class: "fnc-levels-list fnc-scroll", children: levelRows.map((l3, i3) => /* @__PURE__ */ a3("div", { class: "fnc-level-row", children: [
      /* @__PURE__ */ a3(
        "input",
        {
          type: "checkbox",
          checked: l3.on !== false,
          "aria-label": `${t3.levelShown} ${l3.value}`,
          onChange: (e3) => setLevels(levelRows.map((x3, j2) => j2 === i3 ? { ...x3, on: e3.target.checked } : x3))
        }
      ),
      /* @__PURE__ */ a3(
        "input",
        {
          class: "fnc-input fnc-level-value",
          type: "number",
          step: "any",
          defaultValue: String(l3.value),
          "aria-label": t3.levelValue,
          onChange: (e3) => {
            const v3 = Number(e3.target.value);
            if (Number.isFinite(v3) && Math.abs(v3) <= 1e3) setLevels(levelRows.map((x3, j2) => j2 === i3 ? { ...x3, value: v3 } : x3));
          }
        }
      ),
      /* @__PURE__ */ a3(
        ColorPicker,
        {
          class: "fnc-swatch fnc-level-color",
          style: { background: l3.color ?? "#3182F6" },
          tip: t3.levelColor,
          value: l3.color ?? "",
          label: `${t3.levelColor} ${l3.value}`,
          t: t3,
          onPick: (color) => setLevels(levelRows.map((x3, j2) => j2 === i3 ? { ...x3, color } : x3))
        }
      ),
      /* @__PURE__ */ a3(
        "input",
        {
          class: "fnc-input fnc-level-text",
          type: "text",
          maxLength: 40,
          defaultValue: l3.text ?? "",
          placeholder: t3.levelText,
          "aria-label": `${l3.value} ${t3.levelText}`,
          onChange: (e3) => setLevels(levelRows.map((x3, j2) => j2 === i3 ? { ...x3, text: e3.target.value.trim() } : x3))
        }
      ),
      /* @__PURE__ */ a3("button", { class: "fnc-ind-btn", "data-tip": t3.removeLevel, "aria-label": `${l3.value} ${t3.removeLevel}`, onClick: () => setLevels(levelRows.filter((_3, j2) => j2 !== i3)), children: /* @__PURE__ */ a3(SmallCloseIcon, {}) })
    ] }, `${i3}:${l3.value}`)) }),
    /* @__PURE__ */ a3("div", { class: "fnc-menu-sep" }),
    /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-menu-item",
        role: "menuitem",
        onClick: () => {
          const values = levelRows.map((x3) => x3.value);
          const top = values.length ? Math.max(...values) : 0;
          const gap = values.length > 1 ? Math.abs(values[values.length - 1] - values[values.length - 2]) || 1 : 1;
          setLevels([...levelRows, { value: Number((top + gap).toFixed(4)), on: true, color: current }]);
        },
        children: [
          "+ ",
          t3.addLevel
        ]
      }
    ),
    /* @__PURE__ */ a3("button", { class: "fnc-menu-item", role: "menuitem", onClick: resetLevels, children: t3.resetLevels })
  ] });
  const templateBody = () => /* @__PURE__ */ a3($, { children: [
    mine.length === 0 && /* @__PURE__ */ a3("div", { class: "fnc-menu-note", children: t3.noTemplates }),
    mine.map((tpl) => /* @__PURE__ */ a3("div", { class: "fnc-template-row", children: [
      /* @__PURE__ */ a3("button", { class: "fnc-menu-item", role: "menuitem", onClick: () => applyTemplate(tpl), children: [
        /* @__PURE__ */ a3("span", { class: "fnc-swatch", style: { background: tpl.color ?? current } }),
        /* @__PURE__ */ a3("svg", { width: "28", height: "12", viewBox: "0 0 28 12", "aria-hidden": "true", children: /* @__PURE__ */ a3(
          "path",
          {
            d: "M2 6h24",
            stroke: tpl.color ?? current,
            "stroke-width": tpl.style.width ?? 2,
            "stroke-linecap": "round",
            "stroke-dasharray": tpl.style.dash === "dashed" ? "4 3" : tpl.style.dash === "dotted" ? "1 3" : void 0
          }
        ) }),
        /* @__PURE__ */ a3("span", { children: tpl.name })
      ] }),
      /* @__PURE__ */ a3(
        "button",
        {
          class: "fnc-ind-btn",
          "data-tip": t3.deleteTemplate,
          "aria-label": `${tpl.name} ${t3.deleteTemplate}`,
          onClick: () => keepTemplates(mine.filter((x3) => x3 !== tpl)),
          children: /* @__PURE__ */ a3(SmallCloseIcon, {})
        }
      )
    ] })),
    /* @__PURE__ */ a3("div", { class: "fnc-menu-sep" }),
    naming === null ? /* @__PURE__ */ a3($, { children: [
      /* @__PURE__ */ a3("button", { class: "fnc-menu-item", role: "menuitem", onClick: () => setNaming(""), children: t3.saveTemplate }),
      /* @__PURE__ */ a3("button", { class: "fnc-menu-item", role: "menuitem", onClick: resetLook, children: t3.resetDrawingLook })
    ] }) : /* @__PURE__ */ a3(
      "input",
      {
        class: "fnc-selbar-text fnc-template-name",
        value: naming,
        placeholder: t3.templateName,
        "aria-label": t3.templateName,
        maxLength: 30,
        autoFocus: true,
        onInput: (e3) => setNaming(e3.target.value),
        onKeyDown: (e3) => {
          e3.stopPropagation();
          if (e3.key === "Enter") saveTemplate();
          if (e3.key === "Escape") setNaming(null);
        }
      }
    )
  ] });
  const orderBody = () => /* @__PURE__ */ a3($, { children: [
    ["front", t3.bringToFront],
    ["forward", t3.bringForward],
    ["backward", t3.sendBackward],
    ["back", t3.sendToBack]
  ].map(([where, label]) => /* @__PURE__ */ a3("button", { class: "fnc-menu-item", role: "menuitem", disabled: !ctx.chart.canMoveDrawing(d3.id, where), onClick: () => ctx.chart.moveDrawing(d3.id, where), children: label })) });
  const lineMenu = () => /* @__PURE__ */ a3("div", { class: "fnc-selbar-menu", children: [
    /* @__PURE__ */ a3("button", { class: "fnc-btn", "data-tip": phone ? void 0 : `${t3.lineStyle} \xB7 ${t3.lineWidth}`, "aria-label": `${t3.lineStyle} \xB7 ${t3.lineWidth}`, "aria-expanded": menu === "line", onClick: () => setMenu(menu === "line" ? null : "line"), children: /* @__PURE__ */ a3(DashGlyph, { dash, width: style.width ?? 2 }) }),
    menu === "line" && /* @__PURE__ */ a3("div", { class: phone ? "fnc-menu fnc-selbar-pop fnc-line-pop" : "fnc-menu fnc-selbar-pop fnc-line-pop fnc-line-pop-compact", role: "menu", children: [
      /* @__PURE__ */ a3("div", { class: "fnc-ss-row", children: [
        /* @__PURE__ */ a3("span", { children: t3.lineStyle }),
        /* @__PURE__ */ a3("div", { class: "fnc-ss-seg", role: "radiogroup", "aria-label": t3.lineStyle, children: DASH_ORDER.map((k3) => /* @__PURE__ */ a3("button", { role: "radio", "aria-checked": dash === k3, "aria-label": k3 === "solid" ? t3.lineSolid : k3 === "dashed" ? t3.lineDashed : t3.lineDotted, onClick: () => setStyle({ dash: k3 }), children: /* @__PURE__ */ a3(DashGlyph, { dash: k3 }) })) })
      ] }),
      /* @__PURE__ */ a3("div", { class: "fnc-ss-row", children: [
        /* @__PURE__ */ a3("span", { children: t3.lineWidth }),
        /* @__PURE__ */ a3("div", { class: "fnc-ss-seg", role: "radiogroup", "aria-label": t3.lineWidth, children: WIDTHS.map((w2) => /* @__PURE__ */ a3("button", { role: "radio", "aria-checked": (style.width ?? 2) === w2, "aria-label": `${w2}px`, onClick: () => setStyle({ width: w2 }), children: /* @__PURE__ */ a3(DashGlyph, { dash: "solid", width: w2 }) })) })
      ] })
    ] })
  ] });
  const noteBody = () => /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3(
      "textarea",
      {
        defaultValue: style.text ?? "",
        placeholder: t3.noteText,
        "aria-label": t3.noteText,
        onInput: (e3) => {
          const text = e3.target.value;
          const { text: _drop, ...rest } = style;
          setStyleRaw(text.trim() ? { ...rest, text } : rest);
        }
      },
      d3.id
    ),
    /* @__PURE__ */ a3("div", { class: "fnc-note-row", children: [
      /* @__PURE__ */ a3(
        ColorPicker,
        {
          class: "fnc-color fnc-color-btn",
          style: { background: style.textColor ?? d3.color ?? "#3182F6" },
          value: style.textColor ?? d3.color ?? "",
          label: t3.textColor,
          t: t3,
          onPick: (textColor) => setStyle({ textColor })
        }
      ),
      /* @__PURE__ */ a3("select", { class: "fnc-select", "aria-label": t3.fontSize, value: String(style.fontSize ?? 14), onChange: (e3) => setStyle({ fontSize: Number(e3.target.value) }), children: [10, 11, 12, 14, 16, 20, 24, 28, 32, 40].map((n2) => /* @__PURE__ */ a3("option", { value: String(n2), children: [
        n2,
        "px"
      ] })) }),
      /* @__PURE__ */ a3("button", { type: "button", class: "fnc-note-toggle", "aria-pressed": !!style.bold, "aria-label": t3.bold, onClick: () => setStyle({ bold: !style.bold }), children: /* @__PURE__ */ a3("b", { children: "B" }) }),
      /* @__PURE__ */ a3("button", { type: "button", class: "fnc-note-toggle", "aria-pressed": !!style.italic, "aria-label": t3.italic, onClick: () => setStyle({ italic: !style.italic }), children: /* @__PURE__ */ a3("i", { children: "I" }) })
    ] }),
    /* @__PURE__ */ a3("div", { class: "fnc-note-row", children: [
      /* @__PURE__ */ a3("span", { children: t3.noteH }),
      /* @__PURE__ */ a3("select", { class: "fnc-select", "aria-label": t3.noteH, value: style.textH ?? "center", onChange: (e3) => setStyle({ textH: e3.target.value }), children: [
        /* @__PURE__ */ a3("option", { value: "left", children: t3.alignLeft }),
        /* @__PURE__ */ a3("option", { value: "center", children: t3.alignCenter }),
        /* @__PURE__ */ a3("option", { value: "right", children: t3.alignRight })
      ] }),
      /* @__PURE__ */ a3("span", { children: t3.noteV }),
      /* @__PURE__ */ a3(
        "select",
        {
          class: "fnc-select",
          "aria-label": t3.noteV,
          value: style.textV ?? (def?.note === "line" ? "top" : "middle"),
          onChange: (e3) => setStyle({ textV: e3.target.value }),
          children: [
            /* @__PURE__ */ a3("option", { value: "top", children: t3.alignTop }),
            /* @__PURE__ */ a3("option", { value: "middle", children: t3.alignMiddle }),
            /* @__PURE__ */ a3("option", { value: "bottom", children: t3.alignBottom })
          ]
        }
      )
    ] })
  ] });
  const coordsBody = () => /* @__PURE__ */ a3($, { children: /* @__PURE__ */ a3(DrawingCoords, { ctx, drawing: d3, t: t3 }) });
  const visibilityBody = () => /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3("p", { class: "fnc-hint", children: t3.visibilityHint }),
    /* @__PURE__ */ a3(
      IntervalVisibilityEditor,
      {
        t: t3,
        value: style.intervals,
        onChange: (v3) => {
          const intervals = cleanIntervals(v3);
          const { intervals: _drop, ...rest } = style;
          setStyleRaw(intervals ? { ...rest, intervals } : rest);
        }
      }
    )
  ] });
  return /* @__PURE__ */ a3("div", { ref: bar, class: "fnc-selbar", role: "toolbar", style: { left: `${s3.layout.plotWidth / 2 + offset[0]}px`, top: `${8 + offset[1]}px`, "--fnc-selbar-lift": `${lift}px`, "--fnc-selbar-shift": `${shift}px` }, children: [
    /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-btn fnc-selbar-grip",
        "data-tip": t3.moveBar,
        "aria-label": t3.moveBar,
        onPointerDown: startMove,
        onDblClick: () => {
          setOffset([0, 0]);
          writeJson(POS_KEY, [0, 0]);
          setLift(0);
          writeJson(LIFT_KEY, 0);
          setShift(0);
          writeJson(SHIFT_KEY, 0);
        },
        children: /* @__PURE__ */ a3(GripIcon, {})
      }
    ),
    !def?.plain && /* @__PURE__ */ a3(ColorPicker, { class: "fnc-btn fnc-selbar-brush", boardClass: "fnc-palette-big", value: current, label: t3.color, tip: t3.color, t: t3, onPick: pickColor, onOpen: () => setMenu(null), children: /* @__PURE__ */ a3(BrushIcon, { color: current }) }),
    !phone && def && !def.text && !def.plain && /* @__PURE__ */ a3("div", { class: "fnc-selbar-menu", children: [
      /* @__PURE__ */ a3(
        "button",
        {
          class: style.text ? "fnc-btn fnc-btn-on" : "fnc-btn",
          "data-tip": t3.note,
          "aria-label": t3.note,
          "aria-expanded": menu === "note",
          onClick: () => setMenu(menu === "note" ? null : "note"),
          children: /* @__PURE__ */ a3(TextIcon, {})
        }
      ),
      menu === "note" && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-selbar-pop fnc-note-menu", role: "menu", onKeyDown: (e3) => e3.key !== "Escape" && e3.stopPropagation(), children: noteBody() })
    ] }),
    phone && def && (def.text || !def.plain) && /* @__PURE__ */ a3("div", { class: "fnc-selbar-menu", children: [
      /* @__PURE__ */ a3(
        "button",
        {
          class: style.text ? "fnc-btn fnc-btn-on" : "fnc-btn",
          "aria-label": def.text ? t3.drawingText : t3.note,
          "aria-expanded": menu === "note",
          onClick: () => setMenu(menu === "note" ? null : "note"),
          children: /* @__PURE__ */ a3(TextIcon, {})
        }
      ),
      menu === "note" && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-selbar-pop fnc-note-menu", role: "menu", onKeyDown: (e3) => e3.key !== "Escape" && e3.stopPropagation(), children: def.text ? /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3(
          "input",
          {
            class: "fnc-input fnc-ss-text",
            value: style.text ?? "",
            placeholder: t3.textPlaceholder,
            "aria-label": t3.drawingText,
            maxLength: 200,
            onInput: (e3) => setStyle({ text: e3.target.value })
          }
        ),
        /* @__PURE__ */ a3("div", { class: "fnc-ss-row", children: [
          /* @__PURE__ */ a3("span", { children: t3.fontSize }),
          /* @__PURE__ */ a3("div", { class: "fnc-ss-step", children: [
            /* @__PURE__ */ a3("button", { "aria-label": `${t3.fontSize} \u2212`, disabled: fontIndex === 0, onClick: () => setStyle({ fontSize: FONT_SIZES[fontIndex - 1] }), children: "\u2212" }),
            /* @__PURE__ */ a3("b", { children: style.fontSize ?? 14 }),
            /* @__PURE__ */ a3("button", { "aria-label": `${t3.fontSize} +`, disabled: fontIndex >= FONT_SIZES.length - 1, onClick: () => setStyle({ fontSize: FONT_SIZES[fontIndex + 1] }), children: "+" })
          ] })
        ] })
      ] }) : noteBody() })
    ] }),
    phone && !def?.plain && lineMenu(),
    !phone && /* @__PURE__ */ a3($, { children: [
      slots.length > 0 && /* @__PURE__ */ a3("div", { class: "fnc-selbar-menu", children: [
        /* @__PURE__ */ a3("button", { class: "fnc-btn", "data-tip": t3.partColors, "aria-label": t3.partColors, "aria-expanded": menu === "colors", onClick: () => setMenu(menu === "colors" ? null : "colors"), children: /* @__PURE__ */ a3(PaletteIcon, {}) }),
        menu === "colors" && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-selbar-pop fnc-part-menu", role: "menu", children: colorsBody() })
      ] }),
      def?.levels && /* @__PURE__ */ a3("div", { class: "fnc-selbar-menu", children: [
        /* @__PURE__ */ a3("button", { class: "fnc-btn", "data-tip": t3.levels, "aria-label": t3.levels, "aria-expanded": menu === "levels", onClick: () => setMenu(menu === "levels" ? null : "levels"), children: /* @__PURE__ */ a3(LevelsIcon, {}) }),
        menu === "levels" && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-selbar-pop fnc-levels-menu", role: "menu", onKeyDown: (e3) => e3.key !== "Escape" && e3.stopPropagation(), children: levelsBody() })
      ] }),
      !def?.plain && /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("div", { class: "fnc-sep" }),
        lineMenu()
      ] }),
      def?.text && /* @__PURE__ */ a3(
        "input",
        {
          class: "fnc-selbar-text",
          value: style.text ?? "",
          placeholder: t3.textPlaceholder,
          "aria-label": t3.drawingText,
          maxLength: 200,
          onInput: (e3) => setStyle({ text: e3.target.value }),
          onKeyDown: (e3) => e3.stopPropagation()
        }
      ),
      def?.text && /* @__PURE__ */ a3("div", { class: "fnc-selbar-menu", children: [
        /* @__PURE__ */ a3("button", { class: "fnc-btn fnc-selbar-font", "data-tip": t3.fontSize, "aria-label": t3.fontSize, "aria-expanded": menu === "font", onClick: () => setMenu(menu === "font" ? null : "font"), children: style.fontSize ?? 14 }),
        menu === "font" && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-selbar-pop", role: "menu", children: FONT_SIZES.map((size) => /* @__PURE__ */ a3(
          "button",
          {
            class: "fnc-menu-item",
            role: "menuitemradio",
            "aria-checked": (style.fontSize ?? 14) === size,
            onClick: () => {
              setStyle({ fontSize: size });
              setMenu(null);
            },
            children: /* @__PURE__ */ a3("span", { children: [
              size,
              "px"
            ] })
          }
        )) })
      ] })
    ] }),
    actions.length > 0 && /* @__PURE__ */ a3("div", { class: "fnc-sep" }),
    actions.map((a4) => /* @__PURE__ */ a3(
      "button",
      {
        class: `fnc-btn fnc-selbar-action${a4.icon ? "" : " is-text"}${a4.icon === "alert" ? " is-alert" : ""}${a4.pressed ? " is-on" : ""}`,
        "data-tip": a4.label,
        "aria-label": a4.label,
        "aria-pressed": a4.pressed,
        onClick: () => {
          a4.onSelect();
          ctx.chart.selectDrawing(null);
        },
        children: a4.icon === "alert" ? /* @__PURE__ */ a3(BellIcon, {}) : a4.label
      }
    )),
    /* @__PURE__ */ a3("div", { class: "fnc-sep" }),
    !phone && /* @__PURE__ */ a3($, {}),
    /* @__PURE__ */ a3("button", { class: "fnc-btn", "data-tip": locked ? t3.unlock : t3.lock, "aria-label": locked ? t3.unlock : t3.lock, "aria-pressed": locked, onClick: () => setStyle({ locked: !locked }), children: /* @__PURE__ */ a3(LockIcon, { open: !locked }) }),
    /* @__PURE__ */ a3("div", { class: "fnc-selbar-menu", children: [
      /* @__PURE__ */ a3(
        "button",
        {
          class: "fnc-btn",
          "data-tip": t3.moreActions,
          "aria-label": t3.moreActions,
          "aria-expanded": menu === "more",
          onClick: () => {
            setNaming(null);
            setMenu(menu === "more" ? null : "more");
          },
          children: /* @__PURE__ */ a3(MoreIcon, {})
        }
      ),
      menu === "more" && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-selbar-pop fnc-more-menu", role: "menu", children: [
        /* @__PURE__ */ a3(
          "button",
          {
            class: "fnc-menu-item",
            role: "menuitem",
            onClick: () => {
              setMenu(null);
              ctx.chart.duplicateDrawing(d3.id);
            },
            children: /* @__PURE__ */ a3("span", { children: t3.duplicate })
          }
        ),
        /* @__PURE__ */ a3(
          "button",
          {
            class: "fnc-menu-item",
            role: "menuitem",
            onClick: () => {
              ctx.chart.copyDrawing(d3.id);
              setMenu(null);
            },
            children: [
              /* @__PURE__ */ a3("span", { children: t3.copyDrawing }),
              !phone && /* @__PURE__ */ a3("kbd", { children: [
                MOD,
                "C"
              ] })
            ]
          }
        ),
        ctx.chart.canPasteDrawing() && /* @__PURE__ */ a3(
          "button",
          {
            class: "fnc-menu-item",
            role: "menuitem",
            onClick: () => {
              setMenu(null);
              ctx.chart.pasteDrawing();
            },
            children: [
              /* @__PURE__ */ a3("span", { children: t3.pasteDrawing }),
              !phone && /* @__PURE__ */ a3("kbd", { children: [
                MOD,
                "V"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ a3("div", { class: "fnc-menu-sep", role: "separator" }),
        /* @__PURE__ */ a3("div", { class: "fnc-more-title", children: t3.drawingOrder }),
        orderBody(),
        !phone && /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3("div", { class: "fnc-menu-sep", role: "separator" }),
          /* @__PURE__ */ a3("div", { class: "fnc-more-title", children: t3.templates }),
          templateBody()
        ] })
      ] })
    ] }),
    phone && /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-btn",
        "aria-label": t3.style,
        "aria-expanded": sheet,
        onClick: () => {
          setMenu(null);
          setSheet(true);
        },
        children: /* @__PURE__ */ a3(SettingsIcon, {})
      }
    ),
    !phone && def && /* @__PURE__ */ a3("div", { class: "fnc-selbar-menu", children: [
      /* @__PURE__ */ a3(
        "button",
        {
          class: style.intervals ? "fnc-btn fnc-btn-on" : "fnc-btn",
          "data-tip": t3.drawingOptions,
          "aria-label": t3.drawingOptions,
          "aria-expanded": menu === "options",
          onClick: () => {
            setSettingsTab(hasOptions ? "options" : "coords");
            setMenu(menu === "options" ? null : "options");
          },
          children: /* @__PURE__ */ a3(SettingsIcon, {})
        }
      ),
      menu === "options" && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-selbar-pop fnc-options-menu fnc-settings-pop", role: "menu", onKeyDown: (e3) => e3.key !== "Escape" && e3.stopPropagation(), children: [
        /* @__PURE__ */ a3("div", { class: "fnc-tabs", role: "tablist", "aria-label": t3.drawingOptions, children: settingsTabs.map(([k3, label]) => /* @__PURE__ */ a3("button", { type: "button", class: "fnc-tab", role: "tab", "aria-selected": settingsTab === k3, onClick: () => setSettingsTab(k3), children: label })) }),
        /* @__PURE__ */ a3("div", { class: "fnc-settings-pop-body", children: [
          settingsTab === "options" && hasOptions && optionsBody(),
          settingsTab === "coords" && coordsBody(),
          settingsTab === "visibility" && visibilityBody()
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a3("button", { class: "fnc-btn fnc-selbar-delete", "data-tip": t3.remove, "aria-label": t3.remove, onClick: () => ctx.chart.removeDrawing(d3.id), children: /* @__PURE__ */ a3(TrashIcon, {}) }),
    phone && sheet && /* @__PURE__ */ a3(StyleSheet, { ctx, title: t3.style, resetLabel: t3.resetDefaults, onReset: resetLook, onClose: () => setSheet(false), children: [
      !def?.plain && /* @__PURE__ */ a3("section", { class: "fnc-ss-section", children: [
        /* @__PURE__ */ a3("div", { class: "fnc-ss-row", children: [
          /* @__PURE__ */ a3("span", { children: t3.color }),
          /* @__PURE__ */ a3(ColorPicker, { class: "fnc-swatch fnc-ss-color", style: { background: current }, value: current, label: t3.color, t: t3, onPick: pickColor })
        ] }),
        /* @__PURE__ */ a3("div", { class: "fnc-ss-row", children: [
          /* @__PURE__ */ a3("span", { children: t3.lineStyle }),
          /* @__PURE__ */ a3("div", { class: "fnc-ss-seg", role: "radiogroup", "aria-label": t3.lineStyle, children: DASH_ORDER.map((k3) => /* @__PURE__ */ a3("button", { role: "radio", "aria-checked": dash === k3, "aria-label": k3 === "solid" ? t3.lineSolid : k3 === "dashed" ? t3.lineDashed : t3.lineDotted, onClick: () => setStyle({ dash: k3 }), children: /* @__PURE__ */ a3(DashGlyph, { dash: k3 }) })) })
        ] }),
        /* @__PURE__ */ a3("div", { class: "fnc-ss-row", children: [
          /* @__PURE__ */ a3("span", { children: t3.lineWidth }),
          /* @__PURE__ */ a3("div", { class: "fnc-ss-step", children: [
            /* @__PURE__ */ a3("button", { "aria-label": `${t3.lineWidth} \u2212`, disabled: widthIndex === 0, onClick: () => setStyle({ width: WIDTHS[widthIndex - 1] }), children: "\u2212" }),
            /* @__PURE__ */ a3("b", { children: style.width ?? 2 }),
            /* @__PURE__ */ a3("button", { "aria-label": `${t3.lineWidth} +`, disabled: widthIndex >= WIDTHS.length - 1, onClick: () => setStyle({ width: WIDTHS[widthIndex + 1] }), children: "+" })
          ] })
        ] })
      ] }),
      slots.length > 0 && /* @__PURE__ */ a3("section", { class: "fnc-ss-section", children: [
        /* @__PURE__ */ a3("h3", { children: t3.partColors }),
        colorsBody()
      ] }),
      def?.options && def.options.length > 0 && /* @__PURE__ */ a3("section", { class: "fnc-ss-section", children: [
        /* @__PURE__ */ a3("h3", { children: t3.drawingOptions }),
        optionsBody()
      ] }),
      def?.levels && /* @__PURE__ */ a3("section", { class: "fnc-ss-section", children: [
        /* @__PURE__ */ a3("h3", { children: t3.levels }),
        levelsBody()
      ] }),
      /* @__PURE__ */ a3("section", { class: "fnc-ss-section", children: [
        /* @__PURE__ */ a3("h3", { children: t3.coordinates }),
        coordsBody()
      ] }),
      /* @__PURE__ */ a3("section", { class: "fnc-ss-section", children: [
        /* @__PURE__ */ a3("h3", { children: t3.tabVisibility }),
        visibilityBody()
      ] }),
      /* @__PURE__ */ a3("section", { class: "fnc-ss-section", children: [
        /* @__PURE__ */ a3("h3", { children: t3.drawingOrder }),
        orderBody()
      ] }),
      /* @__PURE__ */ a3("section", { class: "fnc-ss-section", children: [
        /* @__PURE__ */ a3("h3", { children: t3.templates }),
        templateBody()
      ] })
    ] })
  ] });
}
function BrushIcon({ color }) {
  return /* @__PURE__ */ a3("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", "stroke-width": "1.6", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true", children: [
    /* @__PURE__ */ a3("path", { d: "M11.4 6.8 15 3.2a1.2 1.2 0 0 1 1.7 1.7L13.1 8.5" }),
    /* @__PURE__ */ a3("path", { d: "M10.4 7.5 12.4 9.5" }),
    /* @__PURE__ */ a3("path", { d: "M10.4 7.5C7.8 7.3 5.6 8.6 4.9 11c-.4 1.3-.5 2.4-1.1 3.4 1.2.1 2.6 0 4-.5 3.1-1 4.6-3 4.6-4.4Z" }),
    /* @__PURE__ */ a3("path", { d: "M8.3 9.9 6.4 12.6" }),
    /* @__PURE__ */ a3("rect", { x: "4.2", y: "15.4", width: "11.6", height: "2", rx: "1", fill: color, stroke: "none" })
  ] });
}
function StyleSheet({ ctx, title, resetLabel, onReset, onClose, children }) {
  const anchor = _2(null);
  const layer = usePageLayer(anchor, ctx.chart.settings);
  const panel = _2(null);
  const drag = _2(null);
  const [dy, setDy] = s2(0);
  const [shown, setShown] = s2(false);
  const [leaving, setLeaving] = s2(false);
  y2(() => {
    const frame = requestAnimationFrame(() => setShown(true));
    const esc = (e3) => e3.key === "Escape" && close();
    document.addEventListener("keydown", esc);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", esc);
    };
  }, []);
  const close = () => {
    setLeaving(true);
    setTimeout(onClose, 180);
  };
  const move = (e3) => {
    const d3 = drag.current;
    if (!d3 || d3.id !== e3.pointerId) return;
    d3.dy = Math.max(0, e3.clientY - d3.y0);
    if (d3.dy > 4 && !panel.current?.hasPointerCapture(e3.pointerId)) panel.current?.setPointerCapture(e3.pointerId);
    setDy(d3.dy);
  };
  const end = (e3) => {
    const d3 = drag.current;
    if (!d3 || d3.id !== e3.pointerId) return;
    drag.current = null;
    const speed = d3.dy / Math.max(1, performance.now() - d3.t0);
    if (d3.dy > 90 || d3.dy > 24 && speed > 0.5) close();
    else setDy(0);
  };
  const sheet = /* @__PURE__ */ a3("div", { class: `fnc-sheet-backdrop${shown && !leaving ? " is-shown" : ""}`, onPointerDown: (e3) => e3.target === e3.currentTarget && close(), children: /* @__PURE__ */ a3(
    "div",
    {
      ref: panel,
      class: "fnc-sheet fnc-style-sheet",
      role: "dialog",
      "aria-label": title,
      style: { transform: shown && !leaving ? `translateY(${dy}px)` : "translateY(100%)", transition: drag.current ? "none" : void 0 },
      onPointerMove: move,
      onPointerUp: end,
      onPointerCancel: end,
      children: [
        /* @__PURE__ */ a3("div", { class: "fnc-sheet-grip fnc-ss-head", onPointerDown: (e3) => drag.current = { id: e3.pointerId, y0: e3.clientY, t0: performance.now(), dy: 0 }, children: [
          /* @__PURE__ */ a3("span", {}),
          /* @__PURE__ */ a3("h2", { children: title }),
          /* @__PURE__ */ a3("button", { class: "fnc-ss-reset", onPointerDown: (e3) => e3.stopPropagation(), onClick: onReset, children: resetLabel })
        ] }),
        /* @__PURE__ */ a3("div", { class: "fnc-ss-body", onKeyDown: (e3) => e3.key !== "Escape" && e3.stopPropagation(), children })
      ]
    }
  ) });
  return /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3("span", { ref: anchor, hidden: true }),
    layer && U(sheet, layer)
  ] });
}

// src/components/range-bar.tsx
import { derivedBase } from "./core.js";
var DAY = 864e5;
var RANGES = [
  { id: "range1D", resolution: "1", from: (now) => now - DAY },
  { id: "range5D", resolution: "5", from: (now) => now - 5 * DAY },
  { id: "range1M", resolution: "30", from: (now) => now - 30 * DAY },
  { id: "range3M", resolution: "60", from: (now) => now - 91 * DAY },
  { id: "range6M", resolution: "120", from: (now) => now - 182 * DAY },
  { id: "rangeYTD", resolution: "1D", from: (now) => Date.UTC(new Date(now).getUTCFullYear(), 0, 1) },
  { id: "range1Y", resolution: "1D", from: (now) => now - 365 * DAY },
  { id: "range5Y", resolution: "1W", from: (now) => now - 5 * 365 * DAY },
  { id: "rangeAll", resolution: "1M", from: () => null }
];
var dateInput = (time) => new Date(time).toISOString().slice(0, 10);
function RangeBar({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const [dateOpen, setDateOpen] = s2(false);
  const [date, setDate] = s2("");
  const [busy, setBusy] = s2(false);
  if (s3.replay.active || s3.replay.selecting) return null;
  const supported = s3.symbol?.supportedResolutions;
  const usable = (resolution) => !supported || supported.includes(resolution) || !!derivedBase(resolution, supported) || resolution === "1M";
  const pick = async (r3) => {
    if (!s3.symbol || busy) return;
    setBusy(true);
    try {
      if (r3.resolution !== s3.resolution) {
        ctx.selectResolution(r3.resolution);
        await new Promise((resolve) => {
          const off = ctx.chart.on("dataChange", () => {
            off();
            resolve();
          });
          setTimeout(() => {
            off();
            resolve();
          }, 8e3);
        });
      }
      const from = r3.from(Date.now());
      if (from === null) await ctx.chart.showAll();
      else await ctx.chart.showRange(from);
    } finally {
      setBusy(false);
    }
  };
  const go = async () => {
    const time = Date.parse(`${date}T00:00:00Z`);
    if (!Number.isFinite(time) || busy) return;
    setBusy(true);
    try {
      await ctx.chart.goToTime(time);
      setDateOpen(false);
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ a3("div", { class: "fnc-ranges", "aria-label": t3.ranges, role: "group", "aria-busy": busy, children: [
    /* @__PURE__ */ a3("div", { class: "fnc-ranges-scroll", children: RANGES.map((r3) => /* @__PURE__ */ a3("button", { class: "fnc-range", disabled: busy || !usable(r3.resolution), onClick: () => void pick(r3), children: t3[r3.id] })) }),
    /* @__PURE__ */ a3("span", { class: "fnc-range-sep" }),
    /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-range fnc-range-date",
        "data-tip": t3.goToDate,
        "aria-label": t3.goToDate,
        "aria-expanded": dateOpen,
        onClick: () => {
          if (!dateOpen) setDate(dateInput(ctx.chart.getVisibleTimeRange()?.from ?? Date.now()));
          setDateOpen(!dateOpen);
        },
        children: /* @__PURE__ */ a3(CalendarIcon, {})
      }
    ),
    dateOpen && /* @__PURE__ */ a3(
      "form",
      {
        class: "fnc-goto",
        onSubmit: (e3) => {
          e3.preventDefault();
          void go();
        },
        onKeyDown: (e3) => e3.key === "Escape" && setDateOpen(false),
        children: [
          /* @__PURE__ */ a3("span", { children: t3.goToDate }),
          /* @__PURE__ */ a3("input", { class: "fnc-input", type: "date", value: date, max: dateInput(Date.now()), onInput: (e3) => setDate(e3.target.value) }),
          /* @__PURE__ */ a3("button", { class: "fnc-btn fnc-goto-go", type: "submit", disabled: busy || !date, children: t3.goTo })
        ]
      }
    )
  ] });
}

// src/components/indicator-dialogs.tsx
import {
  localize as localize3
} from "./core.js";

// src/components/go-to-date.tsx
import { intlLocale } from "./core.js";
var DAY2 = 864e5;
var ymd = (t3) => new Date(t3).toISOString().slice(0, 10);
function parseYmd(text) {
  const m3 = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!m3) return Number.NaN;
  const t3 = Date.UTC(Number(m3[1]), Number(m3[2]) - 1, Number(m3[3]));
  return ymd(t3) === text ? t3 : Number.NaN;
}
function formatTyped(text) {
  const d3 = text.replace(/\D/g, "").slice(0, 8);
  return [d3.slice(0, 4), d3.slice(4, 6), d3.slice(6, 8)].filter(Boolean).join("-");
}
function GoToDateDialog({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const today = Date.now();
  const start = ctx.chart.getVisibleTimeRange()?.from ?? today;
  const [text, setText] = s2(ymd(start));
  const [month, setMonth] = s2(() => {
    const d3 = new Date(start);
    return { y: d3.getUTCFullYear(), m: d3.getUTCMonth() };
  });
  const [busy, setBusy] = s2(false);
  const input = _2(null);
  const close = () => ctx.store.set({ dialog: null });
  y2(() => input.current?.select(), []);
  const picked = parseYmd(text);
  const valid = Number.isFinite(picked) && picked <= today;
  const locale = intlLocale(s3.locale);
  const title = new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", timeZone: "UTC" }).format(Date.UTC(month.y, month.m, 1));
  const weekdays = A2(() => {
    const f4 = new Intl.DateTimeFormat(locale, { weekday: "narrow", timeZone: "UTC" });
    return Array.from({ length: 7 }, (_3, i3) => f4.format(Date.UTC(2023, 0, 1 + i3)));
  }, [locale]);
  const first = Date.UTC(month.y, month.m, 1);
  const lead = new Date(first).getUTCDay();
  const days = new Date(Date.UTC(month.y, month.m + 1, 0)).getUTCDate();
  const cells = [...Array.from({ length: lead }, () => null), ...Array.from({ length: days }, (_3, i3) => first + i3 * DAY2)];
  const shift = (months) => setMonth(({ y: y3, m: m3 }) => {
    const d3 = new Date(Date.UTC(y3, m3 + months, 1));
    return { y: d3.getUTCFullYear(), m: d3.getUTCMonth() };
  });
  const pick = (time) => {
    setText(ymd(time));
    const d3 = new Date(time);
    setMonth({ y: d3.getUTCFullYear(), m: d3.getUTCMonth() });
  };
  const go = async () => {
    if (!valid || busy) return;
    setBusy(true);
    try {
      await ctx.chart.goToTime(picked);
      close();
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ a3("div", { class: "fnc-backdrop", onPointerDown: (e3) => e3.target === e3.currentTarget && close(), children: /* @__PURE__ */ a3("div", { class: "fnc-dialog fnc-goto-dialog", role: "dialog", "aria-modal": "true", "aria-label": t3.goToDate, onKeyDown: (e3) => e3.key === "Escape" && close(), children: [
    /* @__PURE__ */ a3("div", { class: "fnc-dialog-head", children: [
      /* @__PURE__ */ a3("b", { children: t3.goToDate }),
      /* @__PURE__ */ a3("button", { class: "fnc-btn", "aria-label": t3.close, onClick: close, children: /* @__PURE__ */ a3(CloseIcon, {}) })
    ] }),
    /* @__PURE__ */ a3(
      "form",
      {
        class: "fnc-goto-body",
        onSubmit: (e3) => {
          e3.preventDefault();
          void go();
        },
        children: [
          /* @__PURE__ */ a3(
            "input",
            {
              ref: input,
              class: "fnc-input fnc-goto-input",
              value: text,
              inputMode: "numeric",
              placeholder: "YYYY-MM-DD",
              "aria-label": t3.goToDate,
              "aria-invalid": text.length === 10 && !valid,
              onInput: (e3) => {
                const next = formatTyped(e3.target.value);
                setText(next);
                const time = parseYmd(next);
                if (Number.isFinite(time)) {
                  const d3 = new Date(time);
                  setMonth({ y: d3.getUTCFullYear(), m: d3.getUTCMonth() });
                }
              },
              onKeyDown: (e3) => e3.stopPropagation()
            }
          ),
          /* @__PURE__ */ a3("div", { class: "fnc-cal", role: "group", "aria-label": title, children: [
            /* @__PURE__ */ a3("div", { class: "fnc-cal-head", children: [
              /* @__PURE__ */ a3("button", { type: "button", class: "fnc-btn", "aria-label": t3.prevYear, "data-tip": t3.prevYear, onClick: () => shift(-12), children: "\xAB" }),
              /* @__PURE__ */ a3("button", { type: "button", class: "fnc-btn", "aria-label": t3.prevMonth, "data-tip": t3.prevMonth, onClick: () => shift(-1), children: /* @__PURE__ */ a3(ChevronLeftIcon, {}) }),
              /* @__PURE__ */ a3("b", { children: title }),
              /* @__PURE__ */ a3("button", { type: "button", class: "fnc-btn", "aria-label": t3.nextMonth, "data-tip": t3.nextMonth, disabled: first + days * DAY2 > today, onClick: () => shift(1), children: /* @__PURE__ */ a3(ChevronRightIcon, {}) }),
              /* @__PURE__ */ a3("button", { type: "button", class: "fnc-btn", "aria-label": t3.nextYear, "data-tip": t3.nextYear, disabled: Date.UTC(month.y + 1, month.m, 1) > today, onClick: () => shift(12), children: "\xBB" })
            ] }),
            /* @__PURE__ */ a3("div", { class: "fnc-cal-grid", children: [
              weekdays.map((w2) => /* @__PURE__ */ a3("span", { class: "fnc-cal-wd", children: w2 })),
              cells.map(
                (time) => time === null ? /* @__PURE__ */ a3("span", {}) : /* @__PURE__ */ a3(
                  "button",
                  {
                    type: "button",
                    class: `fnc-cal-day${ymd(time) === text ? " is-on" : ""}${ymd(time) === ymd(today) ? " is-today" : ""}`,
                    disabled: time > today,
                    "aria-pressed": ymd(time) === text,
                    onClick: () => pick(time),
                    onDblClick: () => {
                      pick(time);
                      void ctx.chart.goToTime(time).then(close);
                    },
                    children: new Date(time).getUTCDate()
                  }
                )
              )
            ] })
          ] }),
          /* @__PURE__ */ a3("div", { class: "fnc-goto-actions", children: [
            /* @__PURE__ */ a3("button", { type: "button", class: "fnc-btn fnc-goto-today", onClick: () => pick(Date.UTC(new Date(today).getUTCFullYear(), new Date(today).getUTCMonth(), new Date(today).getUTCDate())), children: t3.today }),
            /* @__PURE__ */ a3("button", { type: "submit", class: "fnc-btn fnc-goto-go", disabled: !valid || busy, children: t3.goTo })
          ] })
        ]
      }
    )
  ] }) });
}

// src/components/replay-date.tsx
import { intlLocale as intlLocale2 } from "./core.js";

// src/components/replay-range.ts
var reduce = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
var S2 = (x3, k3, c3) => ({ x: x3, v: 0, t: x3, k: k3, c: reduce() ? 2 * Math.sqrt(k3) : c3 });
var step = (s3, dt) => {
  const a4 = -s3.k * (s3.x - s3.t) - s3.c * s3.v;
  s3.v += a4 * dt;
  s3.x += s3.v * dt;
};
var clamp = (v3, a4, b) => Math.max(a4, Math.min(b, v3));
var f22 = (n2) => n2.toFixed(2);
var FADE_SPRING = [420, 32];
var SOFT = [260, 24];
var PUSH = [420, 41];
var FADE = 0.19;
var PREVIEW = 0.5;
var CAP = 18;
var CH = 40;
var R2 = 18;
var DAY3 = 864e5;
function mountReplayRange(root, opts) {
  const { text } = opts;
  const TODAY = Math.floor(Date.now() / DAY3);
  const el = (tag, cls, parent = root) => {
    const e3 = parent.appendChild(document.createElement(tag));
    e3.className = cls;
    return e3;
  };
  let clock = 0;
  const out = (u3) => 1 - Math.pow(1 - u3, 3);
  const inn = (u3) => u3 * u3 * u3;
  const F2 = (v3 = 0) => ({ from: v3, to: v3, t0: -1e3 });
  const val = (f4) => {
    const u3 = reduce() ? 1 : clamp((clock - f4.t0) / FADE, 0, 1);
    return f4.from + (f4.to - f4.from) * (f4.to >= f4.from ? out(u3) : inn(u3));
  };
  const fadeTo = (f4, to) => {
    if (f4.to === to) return;
    f4.from = val(f4);
    f4.to = to;
    f4.t0 = clock;
  };
  const snap = (f4, v3) => {
    f4.from = f4.to = v3;
    f4.t0 = -1e3;
  };
  const done = (f4) => clock - f4.t0 >= FADE;
  root.style.setProperty("--fnc-rd-fade", `${FADE}s`);
  function roller(host) {
    const a5 = host.appendChild(document.createElement("span"));
    const b2 = host.appendChild(document.createElement("span"));
    const P3 = S2(0, ...FADE_SPRING);
    let cur2 = a5;
    let old = b2;
    let dir = 1;
    return {
      set(t3, d3 = 1) {
        if (cur2.textContent === t3) return;
        if (P3.x > 0.02 && cur2.textContent) {
          cur2.textContent = t3;
          return;
        }
        dir = d3;
        old.textContent = t3;
        [cur2, old] = [old, cur2];
        P3.x = 1;
        P3.v = 0;
        P3.t = 0;
      },
      put(t3) {
        cur2.textContent = t3;
        old.textContent = "";
        P3.x = P3.t = P3.v = 0;
      },
      frame: (dt) => step(P3, dt),
      render() {
        const p3 = clamp(P3.x, 0, 1);
        cur2.style.transform = `translateY(${f22(p3 * 100 * dir)}%)`;
        cur2.style.opacity = (1 - p3).toFixed(3);
        cur2.style.filter = `blur(${f22(p3 * 2)}px)`;
        cur2.style.visibility = "visible";
        old.style.transform = `translateY(${f22((p3 - 1) * 100 * dir)}%)`;
        old.style.opacity = p3.toFixed(3);
        old.style.filter = `blur(${f22((1 - p3) * 2)}px)`;
        old.style.visibility = p3 < 2e-3 ? "hidden" : "visible";
      }
    };
  }
  const head = el("div", "fnc-rd-head");
  const titleEl = el("span", "fnc-rd-title fnc-rd-roll", head);
  const nav = el("div", "fnc-rd-nav", head);
  const arrow = (label, path) => {
    const b2 = el("button", "fnc-rd-arrow", nav);
    b2.type = "button";
    b2.setAttribute("aria-label", label);
    b2.dataset.tip = label;
    b2.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
    return b2;
  };
  const prevYear = arrow(text.prevYear, "M12.5 6l-6 6 6 6M18.5 6l-6 6 6 6");
  const prev = arrow(text.prevMonth, "M14.5 6l-6 6 6 6");
  const next = arrow(text.nextMonth, "M9.5 6l6 6-6 6");
  const nextYear = arrow(text.nextYear, "M5.5 6l6 6-6 6M11.5 6l6 6-6 6");
  const week = el("div", "fnc-rd-week");
  for (const w2 of text.weekdays) el("span", "", week).textContent = w2;
  const view = el("div", "fnc-rd-view");
  view.setAttribute("role", "grid");
  view.setAttribute("aria-label", text.grid);
  const foot = el("div", "fnc-rd-foot");
  const sumEl = el("span", "fnc-rd-sum fnc-rd-roll", foot);
  const chip = el("span", "fnc-rd-chip", foot);
  const nightsEl = el("span", "fnc-rd-roll", chip);
  const sr = el("p", "fnc-rd-sr");
  sr.setAttribute("role", "status");
  const title = roller(titleEl);
  const sum = roller(sumEl);
  const nights = roller(nightsEl);
  const monthOf = (y3, m3) => {
    const d0 = Date.UTC(y3, m3, 1);
    const n2 = new Date(d0);
    return { y: n2.getUTCFullYear(), m: n2.getUTCMonth(), first: Math.round(d0 / DAY3), len: new Date(Date.UTC(n2.getUTCFullYear(), n2.getUTCMonth() + 1, 0)).getUTCDate(), offset: n2.getUTCDay() };
  };
  const todayDate = new Date(TODAY * DAY3);
  const atDate = new Date(Math.min(opts.at, TODAY * DAY3));
  let cur = monthOf(atDate.getUTCFullYear(), atDate.getUTCMonth());
  const rowsOf = (M) => Math.ceil((M.offset + M.len) / 7);
  let a4 = null;
  let b = null;
  let hover = null;
  let mode = "idle";
  let drag = false;
  const bands = [];
  const dots = [];
  const H2 = S2(rowsOf(cur) * CH, ...SOFT);
  const CHIP = F2(0);
  const live = [];
  let active;
  const timers = [];
  const after = (sec, fn) => timers.push({ t: sec, fn });
  const band = () => bands.find((x3) => x3.live);
  const killBand = () => {
    const x3 = band();
    if (x3) {
      x3.live = false;
      fadeTo(x3.f, 0);
    }
  };
  function setPreview(e3) {
    let x3 = band();
    if (a4 === null || e3 === null || e3 <= a4) {
      if (x3 && x3.f.to !== 1) {
        x3.live = false;
        snap(x3.f, 0);
      }
      return;
    }
    if (!x3) {
      x3 = { a: a4, b: e3, f: F2(0), live: true };
      bands.push(x3);
    }
    x3.a = a4;
    x3.b = e3;
    snap(x3.f, PREVIEW);
  }
  function commitBand() {
    if (a4 === null || b === null) return;
    let x3 = band();
    if (!x3) {
      x3 = { a: a4, b, f: F2(0), live: true };
      bands.push(x3);
    }
    x3.a = a4;
    x3.b = b;
    fadeTo(x3.f, 1);
  }
  function setDot(role, d3) {
    const m3 = dots.find((x3) => x3.role === role);
    if (m3 && m3.d === d3) {
      fadeTo(m3.f, 1);
      return;
    }
    if (m3) {
      m3.role = null;
      fadeTo(m3.f, 0);
    }
    if (d3 === null) return;
    let n2 = dots.find((x3) => x3.role === null && x3.d === d3);
    if (!n2) {
      n2 = { d: d3, f: F2(0), role };
      dots.push(n2);
    }
    n2.role = role;
    fadeTo(n2.f, 1);
  }
  function texts() {
    if (a4 === null) sum.set(text.pickStart);
    else if (b === null) sum.set(text.startOnly(text.day(a4)));
    else sum.set(text.range(text.day(a4), text.day(b)));
    if (a4 !== null && b !== null) {
      const t3 = text.days(b - a4 + 1);
      if (val(CHIP) < 0.02) nights.put(t3);
      else nights.set(t3);
      fadeTo(CHIP, 1);
    } else fadeTo(CHIP, 0);
    paint();
    opts.onChange(a4 === null ? null : a4 * DAY3, b === null ? null : b * DAY3);
  }
  function build(M) {
    const host = el("div", "fnc-rd-month", view);
    const rows = rowsOf(M);
    const bl = el("div", "fnc-rd-layer", host);
    const cells = Array.from({ length: M.len }, (_3, k3) => {
      const e3 = el("div", "fnc-rd-day", host);
      e3.textContent = String(k3 + 1);
      const d3 = M.first + k3;
      e3.setAttribute("role", "gridcell");
      e3.setAttribute("aria-label", text.day(d3));
      if (d3 > TODAY) e3.classList.add("is-future");
      if (d3 === TODAY) e3.classList.add("is-today");
      return { e: e3, d: d3, col: (M.offset + k3) % 7, row: Math.floor((M.offset + k3) / 7) };
    });
    const dl = el("div", "fnc-rd-layer", host);
    return { M, el: host, rows, bl, dl, bandEls: [], dotEls: [], cells, X: S2(0, ...PUSH), A: S2(1, ...PUSH) };
  }
  const cw = () => view.clientWidth / 7;
  const place = (o4) => {
    const w2 = cw();
    o4.cells.forEach((c3) => {
      c3.e.style.width = `${f22(w2)}px`;
      c3.e.style.transform = `translate(${f22(c3.col * w2)}px,${c3.row * CH}px)`;
    });
  };
  const track = (o4, d3) => (o4.M.offset + d3 - o4.M.first) * cw() + cw() / 2;
  function paint() {
    const x3 = band();
    const on = !!x3 && x3.f.to === 1;
    live.forEach((o4) => o4.cells.forEach((c3) => c3.e.classList.toggle("is-in", on && c3.d >= x3.a && c3.d <= x3.b)));
  }
  const canGo = (M) => M.first <= TODAY;
  function navState() {
    const nm = monthOf(cur.y, cur.m + 1);
    const ny = monthOf(cur.y + 1, cur.m);
    next.disabled = !canGo(nm);
    nextYear.disabled = !canGo(ny) && !canGo(nm);
  }
  function go(y3, m3, dir) {
    let M = monthOf(y3, m3);
    if (!canGo(M)) M = monthOf(todayDate.getUTCFullYear(), todayDate.getUTCMonth());
    if (M.first === cur.first) return;
    const old = active;
    const W = view.clientWidth;
    old.X.t = -dir * W;
    old.A.t = 0;
    after(0.9, () => {
      old.el.remove();
      live.splice(live.indexOf(old), 1);
    });
    cur = M;
    active = build(M);
    live.push(active);
    place(active);
    paint();
    active.X.x = old.X.x + dir * W;
    active.X.t = 0;
    active.X.v = old.X.v;
    active.A.x = 0.4;
    active.A.t = 1;
    active.A.v = 0;
    H2.t = rowsOf(M) * CH;
    title.set(text.month(M.y, M.m), dir);
    navState();
  }
  prev.onclick = () => go(cur.y, cur.m - 1, -1);
  next.onclick = () => go(cur.y, cur.m + 1, 1);
  prevYear.onclick = () => go(cur.y - 1, cur.m, -1);
  nextYear.onclick = () => go(cur.y + 1, cur.m, 1);
  const dayAt = (e3) => {
    const r3 = view.getBoundingClientRect();
    const w2 = cw();
    const col2 = Math.floor((e3.clientX - r3.left - active.X.x) / w2);
    const row2 = Math.floor((e3.clientY - r3.top) / CH);
    const c3 = active.cells.find((x3) => x3.col === col2 && x3.row === row2);
    return c3 && c3.d <= TODAY ? c3.d : null;
  };
  function clear() {
    killBand();
    setDot("a", null);
    setDot("b", null);
    a4 = b = hover = null;
    mode = "idle";
    drag = false;
    texts();
  }
  function commit(d3) {
    b = d3;
    hover = null;
    mode = "done";
    drag = false;
    commitBand();
    setDot("b", b);
    texts();
    if (a4 !== null) sr.textContent = text.range(text.day(a4), text.day(b));
  }
  function down(d3) {
    if (d3 === null) return;
    if (mode !== "idle" && d3 === a4) {
      clear();
      return;
    }
    if (mode === "end" && a4 !== null && d3 > a4) {
      commit(d3);
      return;
    }
    killBand();
    setDot("b", null);
    a4 = d3;
    b = null;
    hover = null;
    mode = "end";
    drag = true;
    setDot("a", a4);
    texts();
    sr.textContent = text.startOnly(text.day(a4));
  }
  function move(d3) {
    if (mode !== "end" || d3 === hover) return;
    hover = d3;
    setPreview(d3);
  }
  function up() {
    if (!drag) return;
    drag = false;
    if (mode === "end" && a4 !== null && hover !== null && hover > a4) commit(hover);
  }
  view.addEventListener("pointerdown", (e3) => {
    view.setPointerCapture(e3.pointerId);
    down(dayAt(e3));
  });
  view.addEventListener("pointermove", (e3) => {
    if (!drag && !(e3.pointerType === "mouse" && mode === "end")) return;
    move(dayAt(e3));
  });
  view.addEventListener("pointerleave", (e3) => {
    if (!drag && e3.pointerType === "mouse" && mode === "end") move(null);
  });
  view.addEventListener("pointerup", up);
  view.addEventListener("pointercancel", up);
  active = build(cur);
  live.push(active);
  title.put(text.month(cur.y, cur.m));
  navState();
  texts();
  const ro = new ResizeObserver(() => live.forEach(place));
  ro.observe(view);
  place(active);
  function frame(dt) {
    clock += dt;
    for (let i3 = timers.length - 1; i3 >= 0; i3--) if ((timers[i3].t -= dt) <= 0) timers.splice(i3, 1)[0].fn();
    step(H2, dt);
    title.frame(dt);
    sum.frame(dt);
    nights.frame(dt);
    live.forEach((o4) => {
      step(o4.X, dt);
      step(o4.A, dt);
    });
    for (let i3 = bands.length - 1; i3 >= 0; i3--) if (!bands[i3].live && done(bands[i3].f) && val(bands[i3].f) < 1e-3) bands.splice(i3, 1);
    for (let i3 = dots.length - 1; i3 >= 0; i3--) if (dots[i3].role === null && done(dots[i3].f)) dots.splice(i3, 1);
  }
  function render() {
    view.style.height = `${f22(H2.x)}px`;
    const cp = val(CHIP);
    chip.style.opacity = cp.toFixed(3);
    chip.style.transform = `scale(${f22(0.9 + 0.1 * cp)})`;
    title.render();
    sum.render();
    nights.render();
    const w2 = cw();
    const rowLen = 7 * w2;
    live.forEach((o4) => {
      o4.el.style.transform = `translateX(${f22(o4.X.x)}px)`;
      o4.el.style.opacity = clamp(o4.A.x, 0, 1).toFixed(3);
      const m0 = o4.M.offset * w2;
      const m1 = (o4.M.offset + o4.M.len) * w2;
      bands.forEach((x3, i3) => {
        const els = o4.bandEls[i3] ??= Array.from({ length: o4.rows }, () => el("span", "fnc-rd-band", o4.bl));
        const al = val(x3.f);
        const sy = 0.9 + 0.1 * clamp(al / PREVIEW, 0, 1);
        const lo0 = track(o4, x3.a) - CAP;
        const hi0 = track(o4, x3.b) + CAP;
        const lo = Math.max(lo0, m0);
        const hi = Math.min(hi0, m1);
        els.forEach((e3, r3) => {
          const r0 = r3 * rowLen;
          const l3 = Math.max(lo, r0 + 2);
          const rr = Math.min(hi, r0 + rowLen - 2);
          if (al < 2e-3 || rr - l3 < 1) {
            e3.style.opacity = "0";
            return;
          }
          e3.style.opacity = al.toFixed(3);
          e3.style.width = `${f22(rr - l3)}px`;
          e3.style.transform = `translate(${f22(l3 - r0)}px,${r3 * CH + 2}px) scaleY(${sy.toFixed(4)})`;
          const capL = l3 === lo0 ? CAP : 8;
          const capR = rr === hi0 ? CAP : 8;
          e3.style.borderRadius = `${capL}px ${capR}px ${capR}px ${capL}px`;
        });
      });
      for (let i3 = bands.length; i3 < o4.bandEls.length; i3++) o4.bandEls[i3].forEach((e3) => e3.style.opacity = "0");
      dots.forEach((x3, i3) => {
        const e3 = o4.dotEls[i3] ??= el("span", "fnc-rd-dot", o4.dl);
        e3.classList.toggle("is-today", x3.d === TODAY);
        const p3 = val(x3.f);
        const k3 = x3.d - o4.M.first;
        if (p3 < 2e-3 || k3 < 0 || k3 >= o4.M.len) {
          e3.style.visibility = "hidden";
          return;
        }
        const n2 = String(k3 + 1);
        if (e3.textContent !== n2) e3.textContent = n2;
        const x0 = track(o4, x3.d);
        const row2 = Math.floor(x0 / rowLen);
        e3.style.visibility = "visible";
        e3.style.transform = `translate(${f22(x0 - row2 * rowLen)}px,${row2 * CH + CH / 2}px)`;
        e3.style.clipPath = `circle(${f22(R2 * p3)}px at 50% 50%)`;
      });
      for (let i3 = dots.length; i3 < o4.dotEls.length; i3++) o4.dotEls[i3].style.visibility = "hidden";
    });
  }
  let last = performance.now();
  let raf = requestAnimationFrame(function loop(now) {
    const dt = Math.min((now - last) / 1e3, 1 / 30);
    last = now;
    for (let k3 = 0; k3 < 4; k3++) frame(dt / 4);
    render();
    raf = requestAnimationFrame(loop);
  });
  return {
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      root.textContent = "";
    }
  };
}

// src/components/replay-date.tsx
var DAY4 = 864e5;
function ReplayDateDialog({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const host = _2(null);
  const [range, setRange] = s2({ start: null, end: null });
  const [busy, setBusy] = s2(false);
  const close = () => ctx.store.set({ dialog: null });
  const locale = intlLocale2(s3.locale);
  const text = A2(() => {
    const thisYear = (/* @__PURE__ */ new Date()).getUTCFullYear();
    const month = new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", timeZone: "UTC" });
    const day = new Intl.DateTimeFormat(locale, { month: s3.locale === "ko" ? "long" : "short", day: "numeric", timeZone: "UTC" });
    const dayYear = new Intl.DateTimeFormat(locale, { year: "numeric", month: s3.locale === "ko" ? "long" : "short", day: "numeric", timeZone: "UTC" });
    const wd = new Intl.DateTimeFormat(locale, { weekday: "narrow", timeZone: "UTC" });
    const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (_3, k3) => vars[k3] ?? "");
    return {
      month: (y3, m3) => month.format(Date.UTC(y3, m3, 1)),
      day: (d3) => (new Date(d3 * DAY4).getUTCFullYear() === thisYear ? day : dayYear).format(d3 * DAY4),
      // 2023-01-01 was a Sunday.
      weekdays: Array.from({ length: 7 }, (_3, i3) => wd.format(Date.UTC(2023, 0, 1 + i3))),
      pickStart: t3.replayRangePick,
      startOnly: (start2) => fill(t3.replayRangeFrom, { start: start2 }),
      range: (start2, end) => fill(t3.replayRangeSpan, { start: start2, end }),
      days: (n2) => fill(t3.replayRangeDays, { n: String(n2) }),
      prevMonth: t3.prevMonth,
      nextMonth: t3.nextMonth,
      prevYear: t3.prevYear,
      nextYear: t3.nextYear,
      grid: t3.replayDateTitle
    };
  }, [locale]);
  y2(() => {
    if (!host.current) return;
    const at = ctx.chart.getVisibleTimeRange()?.from ?? Date.now();
    const picker = mountReplayRange(host.current, { text, at, onChange: (start2, end) => setRange({ start: start2, end }) });
    return () => picker.destroy();
  }, [text]);
  const start = async () => {
    if (range.start === null || busy) return;
    setBusy(true);
    try {
      await ctx.chart.startReplayAt(range.start, range.end === null ? null : range.end + DAY4 - 1);
      close();
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ a3("div", { class: "fnc-backdrop", onPointerDown: (e3) => e3.target === e3.currentTarget && close(), children: /* @__PURE__ */ a3(
    "div",
    {
      class: "fnc-dialog fnc-rd-dialog",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": t3.replayDateTitle,
      onKeyDown: (e3) => {
        if (e3.key === "Escape") close();
        if (e3.key === "Enter") void start();
      },
      children: [
        /* @__PURE__ */ a3("div", { class: "fnc-rd", ref: host }),
        /* @__PURE__ */ a3("div", { class: "fnc-rd-actions", children: [
          /* @__PURE__ */ a3("button", { type: "button", class: "fnc-btn fnc-rd-cancel", onClick: close, children: t3.cancel }),
          /* @__PURE__ */ a3("button", { type: "button", class: "fnc-btn fnc-rd-go", disabled: range.start === null || busy, onClick: () => void start(), children: range.end === null ? t3.replayStartHere : t3.replayPlayRange })
        ] })
      ]
    }
  ) });
}

// src/components/indicator-settings.tsx
import {
  maLines,
  PRICE_SOURCES,
  resolutionLabel as resolutionLabel2,
  resolutionToMs,
  SERIES_COLORS,
  localize as localize2
} from "./core.js";
var WIDTHS2 = [1, 2, 3, 4];
var KINDS = ["line", "step", "area", "histogram", "columns", "circles", "cross"];
var STYLES = ["solid", "dashed", "dotted"];
var PRECISIONS = [0, 1, 2, 3, 4, 5, 6, 7, 8];
var TIMEFRAMES = ["3", "5", "15", "30", "60", "120", "240", "1D", "1W", "1M"];
var hex6 = (c3) => /^#[0-9a-f]{6}/i.test(c3) ? c3.slice(0, 7) : "#3182f6";
var alphaOf = (c3) => /^#[0-9a-f]{8}$/i.test(c3) ? Math.round(parseInt(c3.slice(7, 9), 16) / 255 * 100) : 100;
var withAlpha = (hex2, pct) => {
  const base = hex6(hex2);
  return pct >= 100 ? base : `${base}${Math.round(Math.max(0, pct) / 100 * 255).toString(16).padStart(2, "0")}`;
};
function ColorField({ value, label, t: t3, onChange }) {
  const pct = alphaOf(value);
  return /* @__PURE__ */ a3("span", { class: "fnc-color-field", children: [
    /* @__PURE__ */ a3(ColorPicker, { class: "fnc-color fnc-color-btn", style: { background: hex6(value) }, value: hex6(value), label, t: t3, onPick: (c3) => onChange(withAlpha(c3, pct)) }),
    /* @__PURE__ */ a3(
      "input",
      {
        type: "range",
        class: "fnc-opacity",
        min: 0,
        max: 100,
        step: 5,
        value: pct,
        "aria-label": `${label} %`,
        title: `${pct}%`,
        onInput: (e3) => onChange(withAlpha(value, Number(e3.currentTarget.value)))
      }
    )
  ] });
}
function seriesRows(def, params, styles, lines) {
  const own = def.compute([], params).series;
  if (lines) {
    return lines.map((l3, i3) => {
      const key = `l${i3}`;
      const s3 = own[i3];
      const st = styles?.[key];
      const color = st?.color ?? s3?.color ?? SERIES_COLORS[i3 % SERIES_COLORS.length];
      return { key, label: `${l3.period || "?"}`, color, width: st?.width ?? s3?.width ?? 1, visible: st?.visible ?? true, lineStyle: st?.lineStyle ?? s3?.lineStyle ?? "solid", kind: st?.kind ?? "line", ownKind: "line" };
    });
  }
  return own.map((s3) => {
    const st = styles?.[s3.key];
    return {
      key: s3.key,
      label: s3.label,
      color: st?.color ?? s3.color,
      width: st?.width ?? s3.width,
      visible: st?.visible ?? s3.visible,
      lineStyle: st?.lineStyle ?? s3.lineStyle ?? "solid",
      kind: st?.kind ?? s3.kind,
      ownKind: s3.kind
    };
  });
}
function SourceSelect({ value, locale, label, onChange }) {
  return /* @__PURE__ */ a3("select", { class: "fnc-select fnc-select-source", value, "aria-label": label, onChange: (e3) => onChange(e3.currentTarget.value), children: PRICE_SOURCES.map((s3) => /* @__PURE__ */ a3("option", { value: s3.value, children: localize2(s3.label, locale) })) });
}
function Check({ label, checked, onChange }) {
  return /* @__PURE__ */ a3("label", { class: "fnc-row fnc-check-row", children: [
    /* @__PURE__ */ a3("input", { type: "checkbox", class: "fnc-check", checked, onChange: (e3) => onChange(e3.currentTarget.checked) }),
    /* @__PURE__ */ a3("span", { children: label })
  ] });
}
function IndicatorSettings({ ctx, id, Dialog: Dialog2 }) {
  const { locale, indicators, resolution, customIntervals, symbol } = useStore(ctx.store);
  const t3 = stringsOf(ctx.store.get());
  const config = indicators.find((c3) => c3.id === id);
  const def = config ? ctx.chart.indicatorDefinition(config.type) ?? null : null;
  const hasLines = !!def?.params.some((p3) => p3.kind === "lines");
  const onIndicator = !!config?.on;
  const initLines = (c3, params = c3?.params) => params && hasLines ? maLines(params).map((l3) => ({ period: String(l3.period), source: l3.source })) : [];
  const [tab, setTab] = s2("inputs");
  const [lines, setLines] = s2(() => initLines(config));
  const [values, setValues] = s2(
    () => Object.fromEntries(Object.entries(config?.params ?? {}).filter(([, v3]) => !Array.isArray(v3)).map(([k3, v3]) => [k3, String(v3)]))
  );
  const [rows, setRows] = s2(() => config && def ? seriesRows(def, config.params, config.styles, hasLines ? initLines(config) : null) : []);
  const [display, setDisplay] = s2(() => ({ ...config?.display ?? {} }));
  const [timeframe, setTimeframe] = s2(config?.timeframe ?? "");
  const [waitClose, setWaitClose] = s2(config?.waitClose !== false);
  const nativeMain = !!def?.overlay;
  const [placement, setPlacement] = s2(config?.placement ?? (nativeMain ? "main" : "pane"));
  const [scale, setScale] = s2(config?.scale);
  const [menu, setMenu] = s2(false);
  const close = () => ctx.store.set({ dialog: null });
  if (!config || !def) return null;
  const probe = def.compute([], config.params);
  const hasLevels = !!probe.levels?.length;
  const hasFill = !!probe.fill || !!probe.fills?.length;
  const downFill = [probe.fill, ...probe.fills ?? []].find((f4) => f4?.downColor)?.downColor;
  const shade = (c3) => /^#[0-9a-f]{8}$/i.test(c3 ?? "") ? c3 : /^#[0-9a-f]{6}$/i.test(c3 ?? "") ? `${c3}${downFill ? "29" : "26"}` : "#3182f626";
  const chartMs = (() => {
    try {
      return resolutionToMs(resolution);
    } catch {
      return 0;
    }
  })();
  const supported = symbol?.supportedResolutions;
  const timeframes = [.../* @__PURE__ */ new Set([...TIMEFRAMES, ...customIntervals])].filter((r3) => {
    try {
      return resolutionToMs(r3) > chartMs && (!supported?.length || supported.includes(r3));
    } catch {
      return false;
    }
  }).sort((a4, b) => resolutionToMs(a4) - resolutionToMs(b));
  if (timeframe && !timeframes.includes(timeframe)) timeframes.push(timeframe);
  const patchRow = (i3, p3) => setRows(rows.map((r3, j2) => j2 === i3 ? { ...r3, ...p3 } : r3));
  const setLinesAndRows = (next) => {
    setLines(next);
    setRows(
      next.map((l3, i3) => {
        const r3 = rows[i3];
        return r3 ? { ...r3, label: l3.period || "?" } : { key: `l${i3}`, label: l3.period || "?", color: SERIES_COLORS[i3 % SERIES_COLORS.length], width: 1, visible: true, lineStyle: "solid", kind: "line", ownKind: "line" };
      })
    );
  };
  const collect = () => {
    const params = {};
    for (const spec of def.params) {
      const clamp2 = (n2) => Math.min(spec.max ?? Infinity, Math.max(spec.min ?? -Infinity, n2));
      if (spec.kind === "lines") params[spec.key] = lines.filter((l3) => Number(l3.period) > 0).map((l3) => ({ period: clamp2(Math.round(Number(l3.period))), source: l3.source }));
      else if (spec.kind === "source") params[spec.key] = values[spec.key] ?? "close";
      else {
        const n2 = Number(values[spec.key]);
        if (Number.isFinite(n2)) params[spec.key] = clamp2(n2);
      }
    }
    const kept = hasLines ? rows.filter((_3, i3) => Number(lines[i3]?.period) > 0) : rows;
    const styles = {};
    kept.forEach((r3, i3) => {
      const key = hasLines ? `l${i3}` : r3.key;
      styles[key] = { color: r3.color, width: r3.width, visible: r3.visible, ...r3.lineStyle !== "solid" ? { lineStyle: r3.lineStyle } : {}, ...r3.kind !== r3.ownKind ? { kind: r3.kind } : {} };
    });
    const d3 = { ...display };
    const intervals = cleanIntervals(d3.intervals);
    if (intervals) d3.intervals = intervals;
    else delete d3.intervals;
    for (const k3 of Object.keys(d3)) if (d3[k3] === void 0) delete d3[k3];
    return { params, styles, display: d3, timeframe, waitClose };
  };
  const apply = (e3) => {
    e3.preventDefault();
    const c3 = collect();
    ctx.chart.updateIndicator(id, {
      params: c3.params,
      styles: c3.styles,
      display: c3.display,
      timeframe: c3.timeframe,
      waitClose: c3.waitClose,
      ...onIndicator ? {} : { placement, ...scale ? { scale } : {} }
    });
    close();
  };
  const reset = () => {
    const params = { ...def.defaults };
    const l3 = hasLines ? maLines(params).map((x3) => ({ period: String(x3.period), source: x3.source })) : [];
    setLines(l3);
    setValues(Object.fromEntries(Object.entries(params).filter(([, v3]) => !Array.isArray(v3)).map(([k3, v3]) => [k3, String(v3)])));
    setRows(seriesRows(def, params, void 0, hasLines ? l3 : null));
    setDisplay({});
    setTimeframe("");
    setWaitClose(true);
    setMenu(false);
  };
  const saveDefaults = () => {
    const c3 = collect();
    ctx.chart.saveIndicatorDefaults(config.type, { params: c3.params, styles: c3.styles, display: c3.display, ...c3.timeframe ? { timeframe: c3.timeframe } : {}, ...c3.waitClose ? {} : { waitClose: false } });
    setMenu(false);
  };
  const hasSaved = !!ctx.chart.indicatorDefaults(config.type);
  const forgetDefaults = () => {
    ctx.chart.saveIndicatorDefaults(config.type, null);
    setMenu(false);
  };
  const setD = (p3) => {
    const next = { ...display, ...p3 };
    for (const k3 of Object.keys(next)) if (next[k3] === void 0) delete next[k3];
    setDisplay(next);
  };
  const kindLabel = (k3) => ({ line: t3.kindLine, step: t3.kindStep, area: t3.kindArea, histogram: t3.kindHistogram, columns: t3.kindColumns, circles: t3.kindCircles, cross: t3.kindCross })[k3];
  const styleLabel = (s3) => ({ solid: t3.lineSolid, dashed: t3.lineDashed, dotted: t3.lineDotted })[s3];
  return /* @__PURE__ */ a3(Dialog2, { title: localize2(def.name, locale), onClose: close, wide: true, children: [
    /* @__PURE__ */ a3("div", { class: "fnc-tabs fnc-settings-tabs", role: "tablist", children: [
      ["inputs", t3.tabInputs],
      ["style", t3.tabStyle],
      ["visibility", t3.tabVisibility]
    ].map(([k3, label]) => /* @__PURE__ */ a3("button", { type: "button", class: "fnc-tab", role: "tab", "aria-selected": tab === k3, onClick: () => setTab(k3), children: label })) }),
    /* @__PURE__ */ a3("form", { class: "fnc-form", onSubmit: apply, children: [
      tab === "inputs" && /* @__PURE__ */ a3($, { children: [
        hasLines ? /* @__PURE__ */ a3("div", { class: "fnc-rows", children: [
          lines.map((l3, i3) => /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
            /* @__PURE__ */ a3("span", { class: "fnc-row-label", children: [
              t3.period,
              i3 + 1
            ] }),
            /* @__PURE__ */ a3(
              "input",
              {
                class: "fnc-input fnc-input-period",
                inputMode: "numeric",
                value: l3.period,
                "aria-label": `${t3.period}${i3 + 1}`,
                onInput: (e3) => setLinesAndRows(lines.map((x3, j2) => j2 === i3 ? { ...x3, period: e3.currentTarget.value.replace(/\D/g, "") } : x3))
              }
            ),
            !onIndicator && /* @__PURE__ */ a3(SourceSelect, { value: l3.source, locale, label: t3.source, onChange: (source) => setLines(lines.map((x3, j2) => j2 === i3 ? { ...x3, source } : x3)) }),
            /* @__PURE__ */ a3(
              "button",
              {
                type: "button",
                class: "fnc-ind-btn",
                "aria-label": t3.removePeriod,
                "data-tip": t3.removePeriod,
                onClick: () => {
                  setLines(lines.filter((_3, j2) => j2 !== i3));
                  setRows(rows.filter((_3, j2) => j2 !== i3));
                },
                children: /* @__PURE__ */ a3(SmallCloseIcon, {})
              }
            )
          ] })),
          /* @__PURE__ */ a3(
            "button",
            {
              type: "button",
              class: "fnc-add-row",
              onClick: () => {
                const last = lines[lines.length - 1];
                setLinesAndRows([...lines, { period: String(last ? Number(last.period) * 2 || 10 : 5), source: "close" }]);
              },
              children: [
                "+ ",
                t3.addPeriod
              ]
            }
          )
        ] }) : def.params.filter((spec) => !(onIndicator && spec.kind === "source")).map((spec) => /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
          /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: localize2(spec.label, locale) }),
          spec.kind === "source" ? /* @__PURE__ */ a3(SourceSelect, { value: values[spec.key] ?? "close", locale, label: localize2(spec.label, locale), onChange: (v3) => setValues({ ...values, [spec.key]: v3 }) }) : /* @__PURE__ */ a3("input", { class: "fnc-input", inputMode: "decimal", value: values[spec.key] ?? "", "aria-label": localize2(spec.label, locale), onInput: (e3) => setValues({ ...values, [spec.key]: e3.currentTarget.value }) })
        ] })),
        /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.calculation }),
          /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
            /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: t3.timeframe }),
            /* @__PURE__ */ a3("select", { class: "fnc-select fnc-select-source", value: timeframe, "aria-label": t3.timeframe, onChange: (e3) => setTimeframe(e3.currentTarget.value), children: [
              /* @__PURE__ */ a3("option", { value: "", children: t3.timeframeChart }),
              timeframes.map((r3) => /* @__PURE__ */ a3("option", { value: r3, children: resolutionLabel2(r3, locale, "long") }))
            ] })
          ] }),
          /* @__PURE__ */ a3(Check, { label: t3.waitClose, checked: waitClose, onChange: setWaitClose }),
          timeframe && /* @__PURE__ */ a3("p", { class: "fnc-hint", children: t3.timeframeHint })
        ] })
      ] }),
      tab === "style" && /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("div", { class: "fnc-rows", children: rows.map((r3, i3) => /* @__PURE__ */ a3("div", { class: "fnc-row fnc-style-row", children: [
          /* @__PURE__ */ a3("input", { type: "checkbox", class: "fnc-check", checked: r3.visible, "aria-label": r3.visible ? t3.hide : t3.show, onChange: (e3) => patchRow(i3, { visible: e3.currentTarget.checked }) }),
          /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", title: r3.label, children: r3.label }),
          /* @__PURE__ */ a3(ColorField, { t: t3, value: /^#[0-9a-f]{6}/i.test(r3.color) ? r3.color : hex6(r3.color), label: t3.color, onChange: (color) => patchRow(i3, { color }) }),
          /* @__PURE__ */ a3("select", { class: "fnc-select fnc-select-width", value: r3.width, "aria-label": t3.lineWidth, onChange: (e3) => patchRow(i3, { width: Number(e3.currentTarget.value) }), children: WIDTHS2.map((w2) => /* @__PURE__ */ a3("option", { value: w2, children: [
            w2,
            "px"
          ] })) }),
          /* @__PURE__ */ a3("select", { class: "fnc-select fnc-select-style", value: r3.lineStyle, "aria-label": t3.lineStyle, onChange: (e3) => patchRow(i3, { lineStyle: e3.currentTarget.value }), children: STYLES.map((s3) => /* @__PURE__ */ a3("option", { value: s3, children: styleLabel(s3) })) }),
          /* @__PURE__ */ a3("select", { class: "fnc-select fnc-select-kind", value: r3.kind, "aria-label": t3.plotType, onChange: (e3) => patchRow(i3, { kind: e3.currentTarget.value }), children: KINDS.map((k3) => /* @__PURE__ */ a3("option", { value: k3, children: kindLabel(k3) })) })
        ] })) }),
        (hasLevels || hasFill) && /* @__PURE__ */ a3($, { children: [
          hasLevels && /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
            /* @__PURE__ */ a3("input", { type: "checkbox", class: "fnc-check", checked: display.levels !== false, "aria-label": t3.indLevels, onChange: (e3) => setD({ levels: e3.currentTarget.checked ? void 0 : false }) }),
            /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: t3.indLevels }),
            /* @__PURE__ */ a3(ColorField, { t: t3, value: display.levelColor ?? "#8b95a1", label: t3.color, onChange: (levelColor) => setD({ levelColor }) })
          ] }),
          hasLevels && display.levels !== false && /* @__PURE__ */ a3("div", { class: "fnc-row fnc-level-values", children: [
            /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: t3.levelValuesLabel }),
            probe.levels.map((l3, i3) => {
              const own = typeof l3 === "number" ? l3 : l3.value;
              const v3 = display.levelValues?.[i3];
              return /* @__PURE__ */ a3(
                "input",
                {
                  class: "fnc-input fnc-input-num",
                  inputMode: "decimal",
                  defaultValue: String(v3 ?? own),
                  "aria-label": `${t3.levelValuesLabel} ${i3 + 1}`,
                  onChange: (e3) => {
                    const n2 = Number(e3.currentTarget.value);
                    const next = probe.levels.map((x3, j2) => display.levelValues?.[j2] ?? (typeof x3 === "number" ? x3 : x3.value));
                    next[i3] = Number.isFinite(n2) ? n2 : own;
                    const same2 = next.every((x3, j2) => x3 === (typeof probe.levels[j2] === "number" ? probe.levels[j2] : probe.levels[j2].value));
                    setD({ levelValues: same2 ? void 0 : next });
                  }
                },
                `${i3}:${v3 ?? own}`
              );
            })
          ] }),
          hasFill && /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
            /* @__PURE__ */ a3("input", { type: "checkbox", class: "fnc-check", checked: display.fill !== false, "aria-label": t3.fillBand, onChange: (e3) => setD({ fill: e3.currentTarget.checked ? void 0 : false }) }),
            /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: downFill ? t3.fillBandUp : t3.fillBand }),
            /* @__PURE__ */ a3(ColorField, { t: t3, value: display.fillColor ?? shade(probe.fill?.color ?? probe.fills?.[0]?.color), label: downFill ? t3.fillBandUp : t3.color, onChange: (fillColor) => setD({ fillColor }) })
          ] }),
          hasFill && downFill && /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
            /* @__PURE__ */ a3("span", { class: "fnc-check-space" }),
            /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: t3.fillBandDown }),
            /* @__PURE__ */ a3(ColorField, { t: t3, value: display.fillDownColor ?? shade(downFill), label: t3.fillBandDown, onChange: (fillDownColor) => setD({ fillDownColor }) })
          ] })
        ] }),
        !onIndicator && /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
            /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: t3.placement }),
            /* @__PURE__ */ a3("select", { class: "fnc-select fnc-select-source", value: placement, "aria-label": t3.placement, onChange: (e3) => setPlacement(e3.currentTarget.value), children: [
              /* @__PURE__ */ a3("option", { value: "main", children: t3.placementMain }),
              /* @__PURE__ */ a3("option", { value: "pane", children: t3.placementPane })
            ] })
          ] }),
          placement === "main" && /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
            /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: t3.scaleLabel }),
            /* @__PURE__ */ a3(
              "select",
              {
                class: "fnc-select fnc-select-source",
                value: scale ?? (nativeMain ? "price" : "own"),
                "aria-label": t3.scaleLabel,
                onChange: (e3) => setScale(e3.currentTarget.value),
                children: [
                  /* @__PURE__ */ a3("option", { value: "price", children: t3.scalePrice }),
                  /* @__PURE__ */ a3("option", { value: "own", children: t3.scaleOwn }),
                  /* @__PURE__ */ a3("option", { value: "left", children: t3.scaleLeft })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.outputValues }),
        /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
          /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: t3.precision }),
          /* @__PURE__ */ a3(
            "select",
            {
              class: "fnc-select fnc-select-source",
              value: display.precision === void 0 ? "" : String(display.precision),
              "aria-label": t3.precision,
              onChange: (e3) => setD({ precision: e3.currentTarget.value === "" ? void 0 : Number(e3.currentTarget.value) }),
              children: [
                /* @__PURE__ */ a3("option", { value: "", children: t3.precisionDefault }),
                PRECISIONS.map((n2) => /* @__PURE__ */ a3("option", { value: String(n2), children: n2 === 0 ? "1" : `0.${"0".repeat(n2 - 1)}1` }))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ a3(Check, { label: t3.axisLabels, checked: display.axisLabels !== false, onChange: (v3) => setD({ axisLabels: v3 ? void 0 : false }) }),
        /* @__PURE__ */ a3(Check, { label: t3.statusValues, checked: display.statusValues !== false, onChange: (v3) => setD({ statusValues: v3 ? void 0 : false }) }),
        /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.inputValues }),
        /* @__PURE__ */ a3(Check, { label: t3.statusInputs, checked: display.statusInputs !== false, onChange: (v3) => setD({ statusInputs: v3 ? void 0 : false }) })
      ] }),
      tab === "visibility" && /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("p", { class: "fnc-hint", children: t3.visibilityHint }),
        /* @__PURE__ */ a3(IntervalVisibilityEditor, { t: t3, value: display.intervals, onChange: (intervals) => setD({ intervals }) })
      ] }),
      /* @__PURE__ */ a3("div", { class: "fnc-form-actions fnc-form-actions-split", children: [
        /* @__PURE__ */ a3("div", { class: "fnc-defaults", children: [
          /* @__PURE__ */ a3("button", { type: "button", class: "fnc-action fnc-action-menu", "aria-haspopup": "menu", "aria-expanded": menu, onClick: () => setMenu(!menu), children: [
            t3.defaults,
            " \u25BE"
          ] }),
          menu && /* @__PURE__ */ a3("div", { class: "fnc-defaults-menu", role: "menu", children: [
            /* @__PURE__ */ a3("button", { type: "button", role: "menuitem", onClick: reset, children: t3.resetIndicator }),
            /* @__PURE__ */ a3("button", { type: "button", role: "menuitem", onClick: saveDefaults, children: t3.saveDefaults }),
            hasSaved && /* @__PURE__ */ a3("button", { type: "button", role: "menuitem", onClick: forgetDefaults, children: t3.forgetDefaults }),
            /* @__PURE__ */ a3(
              "button",
              {
                type: "button",
                role: "menuitem",
                class: "fnc-danger",
                onClick: () => {
                  ctx.chart.removeIndicator(id);
                  close();
                },
                children: t3.remove
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ a3("button", { type: "button", class: "fnc-action", onClick: close, children: t3.cancel }),
        /* @__PURE__ */ a3("button", { type: "submit", class: "fnc-action fnc-action-primary", children: t3.ok })
      ] })
    ] })
  ] });
}

// src/components/settings-dialog.tsx
import {
  CHART_THEMES,
  DEFAULT_CHART_SETTINGS,
  matchChartTheme,
  themeSettings,
  resolutionToMs as resolutionToMs2
} from "./core.js";

// src/layouts.ts
var row = (...children) => ({ dir: "row", children });
var col = (...children) => ({ dir: "col", children });
var LAYOUTS = {
  "1": 0,
  "2-cols": row(0, 1),
  "2-rows": col(0, 1),
  "3-cols": row(0, 1, 2),
  "3-rows": col(0, 1, 2),
  "3-left": row(0, col(1, 2)),
  "3-top": col(0, row(1, 2)),
  "4-grid": col(row(0, 1), row(2, 3)),
  "4-cols": row(0, 1, 2, 3),
  "4-left": row(0, col(1, 2, 3)),
  "6-grid": col(row(0, 1, 2), row(3, 4, 5)),
  "8-grid": col(row(0, 1, 2, 3), row(4, 5, 6, 7))
};
var LAYOUT_GROUPS = [
  ["1"],
  ["2-cols", "2-rows"],
  ["3-cols", "3-rows", "3-left", "3-top"],
  ["4-grid", "4-cols", "4-left"],
  ["6-grid", "8-grid"]
];
var MAX_PANES = 8;
function isLayoutId(value) {
  return typeof value === "string" && value in LAYOUTS;
}
function paneCount(node) {
  if (typeof node === "number") return 1;
  let n2 = 0;
  for (const child of node.children) n2 += paneCount(child);
  return n2;
}
function sizesFor(sizes, key, count) {
  const s3 = sizes[key];
  return s3 && s3.length === count && s3.every((v3) => Number.isFinite(v3) && v3 > 0) ? s3 : Array(count).fill(1);
}
function resizePair(weights, i3, deltaFraction, min = 0.12) {
  const total = weights.reduce((a5, b2) => a5 + b2, 0);
  const a4 = weights[i3];
  const b = weights[i3 + 1];
  const pair = a4 + b;
  const delta = deltaFraction * total;
  const nextA = Math.min(pair * (1 - min), Math.max(pair * min, a4 + delta));
  const next = [...weights];
  next[i3] = nextA;
  next[i3 + 1] = pair - nextA;
  return next;
}
function layoutRects(node, x3 = 0, y3 = 0, w2 = 20, h3 = 16, gap = 1.6) {
  if (typeof node === "number") return [{ x: x3, y: y3, w: w2, h: h3 }];
  const n2 = node.children.length;
  const out = [];
  node.children.forEach((child, i3) => {
    if (node.dir === "row") {
      const cw = (w2 - gap * (n2 - 1)) / n2;
      out.push(...layoutRects(child, x3 + i3 * (cw + gap), y3, cw, h3, gap));
    } else {
      const ch = (h3 - gap * (n2 - 1)) / n2;
      out.push(...layoutRects(child, x3, y3 + i3 * (ch + gap), w2, ch, gap));
    }
  });
  return out;
}

// src/components/layout-menu.tsx
function LayoutGlyph({ id }) {
  return /* @__PURE__ */ a3("svg", { width: "20", height: "16", viewBox: "0 0 20 16", "aria-hidden": "true", children: layoutRects(LAYOUTS[id]).map((r3) => /* @__PURE__ */ a3("rect", { x: r3.x + 0.5, y: r3.y + 0.5, width: Math.max(0, r3.w - 1), height: Math.max(0, r3.h - 1), rx: "1.5", fill: "none", stroke: "currentColor", "stroke-width": "1.2" })) });
}

// src/components/volume-settings.tsx
import { VOLUME_MA_COLORS, VOLUME_MA_MAX, VOLUME_MA_PERIOD_MAX, VOLUME_OPACITY_MAX, VOLUME_OPACITY_MIN } from "./core.js";
var NEXT_PERIODS = [20, 5, 10, 60, 120];
var hex62 = (c3) => /^#[0-9a-f]{6}/i.test(c3) ? c3.slice(0, 7) : toHex(c3);
function VolumeOpacity({ value, t: t3, onChange }) {
  return /* @__PURE__ */ a3("span", { class: "fnc-opacity", children: [
    /* @__PURE__ */ a3(
      "input",
      {
        type: "range",
        min: VOLUME_OPACITY_MIN,
        max: VOLUME_OPACITY_MAX,
        step: 5,
        value,
        "aria-label": `${t3.settingVolume} ${t3.settingVolumeOpacity}`,
        "aria-valuetext": `${value}%`,
        onInput: (e3) => onChange(Number(e3.currentTarget.value))
      }
    ),
    /* @__PURE__ */ a3("output", { children: [
      value,
      "%"
    ] })
  ] });
}
function VolumeSettings({ ctx, Dialog: Dialog2 }) {
  const t3 = stringsOf(ctx.store.get());
  const [before] = s2(() => {
    const s3 = ctx.chart.settings;
    return { volumeMa: s3.volumeMa, volumeUpColor: s3.volumeUpColor, volumeDownColor: s3.volumeDownColor, volumeOpacity: s3.volumeOpacity };
  });
  const [settings, setSettings] = s2(ctx.chart.settings);
  y2(() => ctx.chart.on("settingsChange", setSettings), [ctx.chart]);
  const [typed, setTyped] = s2(() => settings.volumeMa.map((m3) => String(m3.period)));
  const lines = settings.volumeMa;
  const palette = ctx.chart.paletteInUse;
  const close = () => ctx.store.set({ dialog: null });
  const cancel = () => (ctx.chart.setSettings(before), close());
  const setLines = (next) => ctx.chart.setSettings({ volumeMa: next });
  const colorOf = (m3, i3) => m3.color ?? VOLUME_MA_COLORS[i3 % VOLUME_MA_COLORS.length];
  const add = () => {
    const used = new Set(lines.map((m3) => m3.period));
    const period = NEXT_PERIODS.find((p3) => !used.has(p3)) ?? Math.min(VOLUME_MA_PERIOD_MAX, (lines[lines.length - 1]?.period ?? 10) * 2);
    setLines([...lines, { period, color: null }]);
    setTyped([...typed.slice(0, lines.length), String(period)]);
  };
  const remove = (i3) => {
    setLines(lines.filter((_3, j2) => j2 !== i3));
    setTyped(typed.filter((_3, j2) => j2 !== i3));
  };
  const setPeriod = (i3, text) => {
    const digits = text.replace(/\D/g, "").slice(0, 3);
    setTyped(typed.map((x3, j2) => j2 === i3 ? digits : x3));
    const period = Number(digits);
    if (period >= 1) setLines(lines.map((m3, j2) => j2 === i3 ? { ...m3, period: Math.min(VOLUME_MA_PERIOD_MAX, period) } : m3));
  };
  return /* @__PURE__ */ a3(Dialog2, { title: t3.volumeSettings, onClose: cancel, children: /* @__PURE__ */ a3("form", { class: "fnc-form", onSubmit: (e3) => (e3.preventDefault(), close()), children: [
    /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.volumeMa }),
    /* @__PURE__ */ a3("div", { class: "fnc-rows", children: [
      lines.length === 0 && /* @__PURE__ */ a3("p", { class: "fnc-hint", children: t3.volumeMaNone }),
      lines.map((m3, i3) => /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
        /* @__PURE__ */ a3("span", { class: "fnc-row-label", children: t3.period }),
        /* @__PURE__ */ a3(
          "input",
          {
            class: "fnc-input fnc-input-period",
            inputMode: "numeric",
            value: typed[i3] ?? String(m3.period),
            "aria-label": `${t3.volumeMa} ${i3 + 1} ${t3.period}`,
            onInput: (e3) => setPeriod(i3, e3.currentTarget.value),
            onBlur: () => setTyped(typed.map((x3, j2) => j2 === i3 ? String(lines[i3].period) : x3))
          }
        ),
        /* @__PURE__ */ a3(
          ColorPicker,
          {
            class: "fnc-color fnc-color-btn",
            style: { background: hex62(colorOf(m3, i3)) },
            value: hex62(colorOf(m3, i3)),
            label: `${t3.volumeMa} ${i3 + 1} ${t3.color}`,
            t: t3,
            onPick: (color) => setLines(lines.map((x3, j2) => j2 === i3 ? { ...x3, color } : x3))
          }
        ),
        /* @__PURE__ */ a3("button", { type: "button", class: "fnc-ind-btn", "aria-label": `${t3.volumeMa} ${i3 + 1} ${t3.removePeriod}`, "data-tip": t3.removePeriod, onClick: () => remove(i3), children: /* @__PURE__ */ a3(SmallCloseIcon, {}) })
      ] })),
      lines.length < VOLUME_MA_MAX && /* @__PURE__ */ a3("button", { type: "button", class: "fnc-add-row", onClick: add, children: [
        "+ ",
        t3.addVolumeMa
      ] })
    ] }),
    /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.color }),
    [
      ["volumeUpColor", t3.settingVolumeUp, palette.volumeUp],
      ["volumeDownColor", t3.settingVolumeDown, palette.volumeDown]
    ].map(([key, label, shown]) => /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
      /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: label }),
      /* @__PURE__ */ a3(ColorPicker, { class: "fnc-color fnc-color-btn", style: { background: hex62(shown) }, value: hex62(shown), label, t: t3, onPick: (c3) => ctx.chart.setSettings({ [key]: c3 }) })
    ] })),
    /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
      /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: t3.settingVolumeOpacity }),
      /* @__PURE__ */ a3(VolumeOpacity, { value: settings.volumeOpacity, t: t3, onChange: (volumeOpacity) => ctx.chart.setSettings({ volumeOpacity }) })
    ] }),
    /* @__PURE__ */ a3("div", { class: "fnc-form-actions", children: [
      /* @__PURE__ */ a3("button", { type: "button", class: "fnc-action", onClick: cancel, children: t3.cancel }),
      /* @__PURE__ */ a3("button", { type: "submit", class: "fnc-action fnc-action-primary", children: t3.ok })
    ] })
  ] }) });
}

// src/components/settings-dialog.tsx
function toHex(color) {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return "#000000";
  ctx.fillStyle = "#000000";
  ctx.fillStyle = color;
  return ctx.fillStyle.startsWith("#") ? ctx.fillStyle : "#000000";
}
var GRID = [
  { key: "gridHorizontal", label: "settingGridH" },
  { key: "gridVertical", label: "settingGridV" },
  { key: "sessionBreaks", label: "settingSessionBreaks", hint: "settingSessionBreaksHint" },
  { key: "sessionShade", label: "settingSessionShade", hint: "settingSessionShadeHint" }
];
var AXIS_ROWS = [
  { key: "lockRatio", label: "lockRatio" },
  { key: "invertScale", label: "invertScale" }
];
var PRICE_MARK_ROWS = [
  { key: "lastPriceLine", label: "settingLastPrice" },
  { key: "countdown", label: "settingCountdown" },
  { key: "extendedPriceLine", label: "settingExtendedPrice" },
  { key: "highLowMarkers", label: "settingHighLow" }
];
var OHLC_CHOICES = [
  ["auto", "ohlcAuto"],
  ["always", "ohlcAlways"],
  ["crosshair", "ohlcCrosshair"],
  ["off", "ohlcOff"]
];
var VIEW_ROWS = [{ key: "volume", label: "settingVolume" }];
var CONTROL_ROWS = [
  { key: "navigationButtons", label: "settingNavButtons" },
  { key: "touchCrosshairSnap", label: "settingTouchCrosshairSnap", hint: "hintTouchCrosshairSnap" },
  { key: "lockView", label: "lockView" }
];
var WATERMARK_ROWS = [
  { key: "symbolWatermark", label: "settingSymbolWatermark", hint: "hintSymbolWatermark" },
  { key: "replayWatermark", label: "settingReplayWatermark", hint: "hintReplayWatermark" }
];
var SPLIT_SYNC = [
  { key: "crosshair", label: "splitSyncCrosshair", hint: "hintSplitSyncCrosshair" },
  { key: "symbol", label: "splitSyncSymbol", hint: "hintSplitSyncSymbol" },
  { key: "interval", label: "splitSyncInterval", hint: "hintSplitSyncInterval" }
];
var TIME_LINK_CHOICES = [
  { link: "off", label: "timeLinkOff", hint: "hintTimeLinkOff" },
  { link: "mark", label: "timeLinkMark", hint: "hintTimeLinkMark" },
  { link: "jump", label: "timeLinkJump", hint: "hintTimeLinkJump" },
  { link: "follow", label: "timeLinkFollow", hint: "hintTimeLinkFollow" }
];
var MOTION_ROWS = [
  { key: "zoomAnimation", label: "settingZoomAnimation", hint: "hintZoomAnimation" },
  // 이동 관성: how a drag eases out — a motion, with the other animations.
  { key: "scrollInertia", label: "settingScrollInertia", hint: "hintScrollInertia" },
  { key: "priceAxisAnimation", label: "settingAxisAnimation", hint: "hintAxisAnimation" },
  { key: "priceAnimation", label: "settingPriceAnimation", hint: "hintPriceAnimation" },
  { key: "drawOnLoad", label: "settingDrawOnLoad", hint: "hintDrawOnLoad" }
];
var CHART_COLORS = [
  { key: "gridColor", label: "settingGridColor", shown: (p3) => p3.grid },
  { key: "paneBorderColor", label: "settingPaneBorder", shown: (p3) => p3.border },
  { key: "crosshairColor", label: "settingCrosshair", shown: (p3) => p3.crosshair },
  { key: "axisTextColor", label: "settingAxisText", shown: (p3) => p3.axisText },
  { key: "axisBackground", label: "settingAxisBg", shown: (p3) => p3.axisBackground }
];
var UP_DOWN_COLORS = [
  { key: "upColor", label: "settingUpColor", shown: (p3) => p3.up, hint: "hintUpDownColor" },
  { key: "downColor", label: "settingDownColor", shown: (p3) => p3.down, hint: "hintUpDownColor" }
];
var CANDLE_COLORS = [
  { key: "upCandleColor", label: "settingUpBody", shown: (p3) => p3.upCandle, hint: "hintCandleColor" },
  { key: "downCandleColor", label: "settingDownBody", shown: (p3) => p3.downCandle, hint: "hintCandleColor" },
  { key: "upBorderColor", label: "settingUpBorder", shown: (p3) => p3.upBorder },
  { key: "downBorderColor", label: "settingDownBorder", shown: (p3) => p3.downBorder },
  { key: "upWickColor", label: "settingUpWick", shown: (p3) => p3.upWick },
  { key: "downWickColor", label: "settingDownWick", shown: (p3) => p3.downWick }
];
var VOLUME_COLORS = [
  { key: "volumeUpColor", label: "settingVolumeUp", shown: (p3) => p3.volumeUp, seeThrough: true },
  { key: "volumeDownColor", label: "settingVolumeDown", shown: (p3) => p3.volumeDown, seeThrough: true }
];
var SCALES = [
  { mode: "normal", label: "scaleNormal" },
  { mode: "percent", label: "scalePercentLong" },
  { mode: "indexed", label: "scaleIndexed" },
  { mode: "log", label: "scaleLog" }
];
function SettingsDialog({ ctx }) {
  const { locale } = useStore(ctx.store);
  const t3 = stringsOf(ctx.store.get());
  const [settings, setSettings] = s2(ctx.chart.settings);
  const [tab, setTab] = s2("look");
  const [, bump] = s2(0);
  const appToggles = ctx.settingsToggles?.(ctx.chart) ?? [];
  y2(() => ctx.chart.on("settingsChange", setSettings), [ctx.chart]);
  const close = () => ctx.store.set({ dialog: null });
  const split = useSplitCount(ctx) > 1;
  const [scope, setScope] = s2(() => readScope() === "one" ? "one" : "all");
  const pickScope = (next) => {
    setScope(next);
    writeScope(next);
  };
  const set = (patch) => scope === "all" && ctx.multi ? ctx.multi.applySettings(patch) : ctx.chart.setSettings(patch);
  const appSections = ctx.settingsSections?.(ctx.chart) ?? [];
  const themeColor = (name) => toHex(getComputedStyle(ctx.root).getPropertyValue(name).trim());
  const currentTheme = matchChartTheme(settings);
  const palette = ctx.chart.paletteInUse;
  const colorRow = ({ key, label, shown: shown2, seeThrough, hint }) => /* @__PURE__ */ a3("div", { class: "fnc-row fnc-color-row", children: [
    /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: t3[label] }),
    hint && /* @__PURE__ */ a3(Info, { text: t3[hint] }),
    settings[key] && /* @__PURE__ */ a3("button", { type: "button", class: "fnc-color-reset", title: t3.followTheme, "aria-label": `${t3[label]} ${t3.followTheme}`, onClick: () => set({ [key]: null }), children: /* @__PURE__ */ a3(ResetIcon, {}) }),
    /* @__PURE__ */ a3(Swatch, { t: t3, label: t3[label], color: toHex(shown2(palette)), seeThrough: seeThrough ? settings.volumeOpacity / 100 : void 0, onPick: (c3) => set({ [key]: c3 }) })
  ] });
  const sessionLineRow = (kind) => {
    const open = kind === "open";
    const colorKey = open ? "sessionOpenColor" : "sessionCloseColor";
    const widthKey = open ? "sessionOpenWidth" : "sessionCloseWidth";
    const styleKey = open ? "sessionOpenStyle" : "sessionCloseStyle";
    const label = t3[open ? "settingSessionOpenColor" : "settingSessionCloseColor"];
    return /* @__PURE__ */ a3("div", { class: "fnc-row fnc-color-row", children: [
      /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: label }),
      settings[colorKey] && /* @__PURE__ */ a3("button", { type: "button", class: "fnc-color-reset", title: t3.followTheme, "aria-label": `${label} ${t3.followTheme}`, onClick: () => set({ [colorKey]: null }), children: /* @__PURE__ */ a3(ResetIcon, {}) }),
      /* @__PURE__ */ a3("select", { class: "fnc-settings-select", "aria-label": `${label} ${t3.lineWidth}`, value: String(settings[widthKey]), onChange: (e3) => set({ [widthKey]: Number(e3.currentTarget.value) }), children: [1, 2, 3, 4].map((w2) => /* @__PURE__ */ a3("option", { value: String(w2), children: [
        w2,
        "px"
      ] })) }),
      /* @__PURE__ */ a3("select", { class: "fnc-settings-select", "aria-label": `${label} ${t3.lineStyle}`, value: settings[styleKey], onChange: (e3) => set({ [styleKey]: e3.currentTarget.value }), children: [
        /* @__PURE__ */ a3("option", { value: "solid", children: t3.lineSolid }),
        /* @__PURE__ */ a3("option", { value: "dashed", children: t3.lineDashed }),
        /* @__PURE__ */ a3("option", { value: "dotted", children: t3.lineDotted })
      ] }),
      /* @__PURE__ */ a3(Swatch, { t: t3, label, color: toHex(ctx.chart.sessionLineColors[kind]), onPick: (c3) => set({ [colorKey]: c3 }) })
    ] });
  };
  const tabs = [
    ["look", t3.settingsTabLook],
    ["scale", t3.settingsScale],
    ["view", t3.settingsDisplay],
    // 화면 분할: only in the split-view widget (its layout, what its charts share, one moment).
    ...ctx.multi ? [["split", t3.layout]] : [],
    ["motion", t3.settingsTabMotion],
    ...appToggles.length > 0 ? [["symbol", t3.settingsSymbol]] : []
  ];
  const shown = tabs.some(([k3]) => k3 === tab) ? tab : "look";
  const setRow = (key, on) => ctx.multi && WATERMARK_ROWS.some((r3) => r3.key === key) ? ctx.multi.applySettings({ [key]: on }) : set({ [key]: on });
  const appRows = (tab2) => appSections.filter((sec) => sec.tab === tab2 && sec.rows.length).map((sec) => /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3("div", { class: "fnc-section", children: sec.title }),
    sec.rows.map(
      (row2) => "checked" in row2 ? /* @__PURE__ */ a3("label", { class: "fnc-row fnc-toggle-row", children: [
        /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: row2.label }),
        row2.hint && /* @__PURE__ */ a3(Info, { text: row2.hint }),
        /* @__PURE__ */ a3("input", { type: "checkbox", role: "switch", class: "fnc-switch", checked: row2.checked, onChange: (e3) => (row2.onChange(e3.currentTarget.checked), bump((n2) => n2 + 1)) })
      ] }) : "options" in row2 ? /* @__PURE__ */ a3("label", { class: "fnc-row fnc-toggle-row", children: [
        /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: row2.label }),
        row2.hint && /* @__PURE__ */ a3(Info, { text: row2.hint }),
        /* @__PURE__ */ a3("select", { class: "fnc-settings-select fnc-app-select", value: row2.value, onChange: (e3) => (row2.onChange(e3.currentTarget.value), bump((n2) => n2 + 1)), children: row2.options.map((o4) => /* @__PURE__ */ a3("option", { value: o4.value, children: o4.label })) })
      ] }) : /* @__PURE__ */ a3("div", { class: "fnc-row fnc-toggle-row", children: [
        /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: row2.label }),
        row2.hint && /* @__PURE__ */ a3(Info, { text: row2.hint }),
        /* @__PURE__ */ a3("button", { type: "button", class: "fnc-action fnc-app-link", onClick: () => (close(), row2.onSelect()), children: row2.action })
      ] })
    )
  ] }));
  const toggles = (rows) => rows.map(({ key, label, hint }) => /* @__PURE__ */ a3("label", { class: "fnc-row fnc-toggle-row", children: [
    /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: t3[label] }),
    hint && /* @__PURE__ */ a3(Info, { text: t3[hint] }),
    /* @__PURE__ */ a3("input", { type: "checkbox", role: "switch", class: "fnc-switch", checked: settings[key], onChange: (e3) => setRow(key, e3.currentTarget.checked) })
  ] }));
  const [autoScale, setAutoScale] = s2(() => ctx.chart.priceAutoScale);
  const autoScaleRow = /* @__PURE__ */ a3("label", { class: "fnc-row fnc-toggle-row", children: [
    /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: t3.settingAutoScale }),
    /* @__PURE__ */ a3(Info, { text: t3.hintAutoScale }),
    /* @__PURE__ */ a3(
      "input",
      {
        type: "checkbox",
        role: "switch",
        class: "fnc-switch",
        checked: autoScale,
        disabled: settings.lockView,
        onChange: (e3) => {
          ctx.chart.setPriceAutoScale(e3.currentTarget.checked);
          setAutoScale(ctx.chart.priceAutoScale);
        }
      }
    )
  ] });
  const anchor = _2(null);
  const layer = usePageLayer(anchor, settings);
  const dialog = /* @__PURE__ */ a3("div", { class: "fnc-backdrop", onPointerDown: (e3) => e3.target === e3.currentTarget && close(), children: /* @__PURE__ */ a3("div", { class: "fnc-dialog fnc-settings-dialog", role: "dialog", "aria-modal": "true", "aria-label": t3.chartSettings, onKeyDown: (e3) => e3.key === "Escape" && close(), children: [
    /* @__PURE__ */ a3("div", { class: "fnc-dialog-head", children: [
      /* @__PURE__ */ a3("b", { children: t3.chartSettings }),
      split && /* @__PURE__ */ a3("div", { class: "fnc-seg fnc-scope-seg", role: "radiogroup", "aria-label": t3.settingsScope, children: ["one", "all"].map((k3) => /* @__PURE__ */ a3("button", { type: "button", role: "radio", "aria-checked": scope === k3, "data-tip": k3 === "one" ? t3.hintScopeOne : t3.hintScopeAll, onClick: () => pickScope(k3), children: k3 === "one" ? t3.scopeOne : t3.scopeAll })) }),
      /* @__PURE__ */ a3("button", { class: "fnc-btn", "aria-label": t3.close, onClick: close, children: /* @__PURE__ */ a3(CloseIcon, {}) })
    ] }),
    /* @__PURE__ */ a3("div", { class: "fnc-settings-body", children: [
      /* @__PURE__ */ a3("div", { class: "fnc-settings-side", children: [
        /* @__PURE__ */ a3("div", { class: "fnc-tabs fnc-settings-tabs", role: "tablist", "aria-label": t3.chartSettings, children: tabs.map(([k3, label]) => /* @__PURE__ */ a3("button", { type: "button", class: "fnc-tab", role: "tab", "aria-selected": shown === k3, onClick: () => setTab(k3), children: label })) }),
        /* @__PURE__ */ a3("form", { class: "fnc-form fnc-settings-form", onSubmit: (e3) => (e3.preventDefault(), close()), children: [
          shown === "look" && /* @__PURE__ */ a3($, { children: [
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsTheme }),
            /* @__PURE__ */ a3("div", { class: "fnc-themes", role: "radiogroup", "aria-label": t3.settingsTheme, children: CHART_THEMES.map((theme) => {
              const c3 = theme.colors;
              const bg = c3.background ?? themeColor("--fnc-bg");
              const grid = c3.gridColor ?? themeColor("--fnc-border");
              const up = c3.upColor ?? themeColor("--fnc-up");
              const down = c3.downColor ?? themeColor("--fnc-down");
              return /* @__PURE__ */ a3("button", { type: "button", role: "radio", class: "fnc-theme", "aria-checked": currentTheme?.id === theme.id, onClick: () => set(themeSettings(theme)), children: [
                /* @__PURE__ */ a3("svg", { class: "fnc-theme-swatch", viewBox: "0 0 56 36", "aria-hidden": "true", children: [
                  /* @__PURE__ */ a3("rect", { x: "0.5", y: "0.5", width: "55", height: "35", rx: "5", fill: bg, stroke: grid }),
                  /* @__PURE__ */ a3("path", { d: "M4 12h48M4 24h48", stroke: grid }),
                  /* @__PURE__ */ a3("path", { d: "M21 6v24", stroke: up, "stroke-width": "1.5" }),
                  /* @__PURE__ */ a3("rect", { x: "17", y: "11", width: "8", height: "13", rx: "1", fill: up }),
                  /* @__PURE__ */ a3("path", { d: "M35 8v22", stroke: down, "stroke-width": "1.5" }),
                  /* @__PURE__ */ a3("rect", { x: "31", y: "13", width: "8", height: "11", rx: "1", fill: down })
                ] }),
                /* @__PURE__ */ a3("span", { children: locale === "ko" ? theme.name.ko : theme.name.en })
              ] });
            }) }),
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsChart }),
            /* @__PURE__ */ a3("div", { class: "fnc-row fnc-color-row", children: [
              /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: t3.settingBackground }),
              (settings.background || settings.backgroundBottom || settings.backgroundStyle !== "solid") && /* @__PURE__ */ a3(
                "button",
                {
                  type: "button",
                  class: "fnc-color-reset",
                  title: t3.followTheme,
                  "aria-label": `${t3.settingBackground} ${t3.followTheme}`,
                  onClick: () => set({ background: null, backgroundBottom: null, backgroundStyle: "solid" }),
                  children: /* @__PURE__ */ a3(ResetIcon, {})
                }
              ),
              /* @__PURE__ */ a3(
                "select",
                {
                  class: "fnc-settings-select",
                  "aria-label": t3.settingBackground,
                  value: settings.backgroundStyle,
                  onChange: (e3) => set({ backgroundStyle: e3.currentTarget.value }),
                  children: [
                    /* @__PURE__ */ a3("option", { value: "solid", children: t3.bgSolid }),
                    /* @__PURE__ */ a3("option", { value: "gradient", children: t3.bgGradient })
                  ]
                }
              ),
              /* @__PURE__ */ a3(Swatch, { t: t3, label: t3.settingBackground, color: toHex(palette.background), onPick: (c3) => set({ background: c3 }) }),
              settings.backgroundStyle === "gradient" && /* @__PURE__ */ a3(Swatch, { t: t3, label: t3.bgGradientBottom, color: toHex(palette.backgroundBottom ?? palette.background), onPick: (c3) => set({ backgroundBottom: c3 }) })
            ] }),
            CHART_COLORS.map(colorRow),
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsUpDown }),
            UP_DOWN_COLORS.map(colorRow),
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsCandles }),
            CANDLE_COLORS.map(colorRow),
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingVolume }),
            VOLUME_COLORS.map(colorRow),
            /* @__PURE__ */ a3("div", { class: "fnc-row fnc-color-row", children: [
              /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: t3.settingVolumeOpacity }),
              /* @__PURE__ */ a3(VolumeOpacity, { value: settings.volumeOpacity, t: t3, onChange: (volumeOpacity) => set({ volumeOpacity }) })
            ] }),
            /* @__PURE__ */ a3("div", { class: "fnc-row fnc-toggle-row", children: [
              /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: t3.volumeMa }),
              /* @__PURE__ */ a3("button", { type: "button", class: "fnc-action fnc-app-link", onClick: () => ctx.store.set({ dialog: { kind: "volumeSettings" } }), children: settings.volumeMa.length ? settings.volumeMa.map((m3) => `MA${m3.period}`).join(" \xB7 ") : t3.addVolumeMa })
            ] }),
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsGrid }),
            toggles(GRID),
            settings.sessionBreaks && /* @__PURE__ */ a3($, { children: [
              sessionLineRow("open"),
              sessionLineRow("close"),
              toggles([{ key: "sessionCloseDate", label: "settingSessionCloseDate" }])
            ] })
          ] }),
          shown === "scale" && /* @__PURE__ */ a3($, { children: [
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsAxis }),
            /* @__PURE__ */ a3("div", { class: "fnc-seg fnc-settings-seg", role: "radiogroup", "aria-label": t3.settingsScale, children: SCALES.map(({ mode, label }) => /* @__PURE__ */ a3("button", { type: "button", role: "radio", "aria-checked": settings.priceScale === mode, onClick: () => set({ priceScale: mode }), children: t3[label] })) }),
            autoScaleRow,
            toggles(AXIS_ROWS),
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsPriceMarks }),
            toggles(PRICE_MARK_ROWS),
            appRows("scale")
          ] }),
          shown === "view" && /* @__PURE__ */ a3($, { children: [
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsShown }),
            toggles(VIEW_ROWS),
            /* @__PURE__ */ a3("label", { class: "fnc-row fnc-toggle-row", children: [
              /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: t3.settingOhlcValues }),
              /* @__PURE__ */ a3(Info, { text: t3.hintOhlcValues }),
              /* @__PURE__ */ a3(
                "select",
                {
                  class: "fnc-settings-select fnc-app-select",
                  "aria-label": t3.settingOhlcValues,
                  value: settings.ohlcValues,
                  onChange: (e3) => set({ ohlcValues: e3.currentTarget.value }),
                  children: OHLC_CHOICES.map(([v3, label]) => /* @__PURE__ */ a3("option", { value: v3, children: t3[label] }))
                }
              )
            ] }),
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsControl }),
            toggles(CONTROL_ROWS),
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsWatermark }),
            toggles(WATERMARK_ROWS),
            appRows("view")
          ] }),
          shown === "split" && ctx.multi && /* @__PURE__ */ a3(SplitSettings, { multi: ctx.multi, timeLink: settings.timeLink, t: t3 }),
          shown === "motion" && /* @__PURE__ */ a3($, { children: [
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsTabMotion }),
            toggles(MOTION_ROWS)
          ] }),
          shown === "symbol" && appToggles.map((item) => /* @__PURE__ */ a3("label", { class: "fnc-row fnc-toggle-row", children: [
            /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: [
              item.label,
              item.hint && /* @__PURE__ */ a3("small", { class: "fnc-toggle-hint", children: item.hint })
            ] }),
            /* @__PURE__ */ a3(
              "input",
              {
                type: "checkbox",
                role: "switch",
                class: "fnc-switch",
                checked: item.checked,
                onChange: (e3) => {
                  item.onChange(e3.currentTarget.checked);
                  bump((n2) => n2 + 1);
                }
              }
            )
          ] }))
        ] })
      ] }),
      /* @__PURE__ */ a3(Preview, { ctx, settings, t: t3 })
    ] }),
    /* @__PURE__ */ a3("div", { class: "fnc-form-actions fnc-settings-actions", children: [
      /* @__PURE__ */ a3("button", { type: "button", class: "fnc-action fnc-action-danger", onClick: () => set(DEFAULT_CHART_SETTINGS), children: t3.resetDefaults }),
      /* @__PURE__ */ a3("button", { type: "button", class: "fnc-action fnc-action-primary", onClick: close, children: t3.done })
    ] })
  ] }) });
  return /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3("span", { ref: anchor, hidden: true }),
    layer && U(dialog, layer)
  ] });
}
function Swatch({ label, color, seeThrough, t: t3, onPick }) {
  return /* @__PURE__ */ a3(
    ColorPicker,
    {
      class: seeThrough !== void 0 ? "fnc-swatch-pick is-see-through" : "fnc-swatch-pick",
      style: seeThrough !== void 0 ? { "--fnc-see-through": String(seeThrough) } : {},
      tip: label,
      value: color,
      label,
      t: t3,
      onPick,
      children: /* @__PURE__ */ a3("span", { style: { background: color } })
    }
  );
}
function Info({ text }) {
  return /* @__PURE__ */ a3("span", { class: "fnc-info", tabIndex: 0, role: "img", "aria-label": text, onClick: (e3) => e3.preventDefault(), children: [
    /* @__PURE__ */ a3("svg", { width: "18", height: "18", viewBox: "0 0 18 18", "aria-hidden": "true", children: [
      /* @__PURE__ */ a3("circle", { cx: "9", cy: "5.6", r: "1.25", fill: "currentColor" }),
      /* @__PURE__ */ a3("rect", { x: "8", y: "7.9", width: "2", height: "5.6", rx: "1", fill: "currentColor" })
    ] }),
    /* @__PURE__ */ a3("span", { class: "fnc-info-tip", "aria-hidden": "true", children: text })
  ] });
}
function Preview({ ctx, settings, t: t3 }) {
  const host = _2(null);
  const demo = _2(null);
  const reload = _2(() => {
  });
  y2(() => {
    const el = host.current;
    if (!el) return;
    const real = ctx.chart;
    const locale = ctx.store.get().locale;
    const resolution = real.currentResolution ?? "1D";
    const interval = Math.min(resolutionToMs2(resolution), 7 * 864e5);
    const symbol = {
      symbol: PREVIEW_SYMBOL,
      name: locale === "ko" ? "\uD380\uB124\uC2A4\uD2B8" : "Funnest",
      exchange: locale === "ko" ? "\uB370\uBAA8" : "Demo",
      timezone: real.symbolInfo?.timezone ?? "Asia/Seoul",
      session: "24x7",
      pricePrecision: 0,
      tickSize: 1,
      logoUrl: FUNNEST_LOGO,
      supportedResolutions: [resolution]
    };
    const volume = 12e5;
    const bars = demoBars(PREVIEW_PRICE, interval, 400, volume);
    let timer = null;
    const feed = {
      resolveSymbol: async () => symbol,
      getBars: async () => ({ bars: bars.slice(), noMoreData: true }),
      subscribeBars: (_s, _r, onBar) => {
        let ticks = 0;
        timer = setInterval(() => {
          const last = bars[bars.length - 1];
          const close = Math.round(last.close + last.close * 25e-4 * (Math.random() - 0.48));
          if (++ticks % 8 === 0) {
            bars.push({ time: last.time + interval, open: last.close, high: Math.max(last.close, close), low: Math.min(last.close, close), close, volume: volume * 0.05 * Math.random() });
          } else {
            bars[bars.length - 1] = { ...last, close, high: Math.max(last.high, close), low: Math.min(last.low, close), volume: (last.volume ?? 0) + volume * 0.04 * Math.random() };
          }
          onBar(bars[bars.length - 1]);
        }, 450);
        return () => {
          if (timer) clearInterval(timer);
          timer = null;
        };
      }
    };
    const scheme = ctx.root.closest("[data-color-scheme]")?.dataset.colorScheme === "dark" ? "dark" : "light";
    const widget = createTradingChart(el, {
      datafeed: feed,
      symbol: PREVIEW_SYMBOL,
      resolution,
      storageKey: null,
      searchHotkey: false,
      drawingToolbar: false,
      attribution: false,
      chartType: real.type,
      colorScheme: scheme,
      theme: real.themeTokens,
      locale,
      settings: real.settings,
      pauseWhenHidden: false
    });
    demo.current = widget.chart;
    const state = { ...real.save(), symbol: PREVIEW_SYMBOL, resolution, indicators: [], drawings: {}, compares: [], paneWeights: {} };
    const load = () => void widget.load(state).catch(() => {
    });
    reload.current = load;
    load();
    return () => {
      demo.current = null;
      widget.destroy();
    };
  }, [ctx.chart]);
  const drawOnLoad = _2(settings.drawOnLoad);
  y2(() => {
    demo.current?.setSettings(settings);
    if (settings.drawOnLoad && !drawOnLoad.current) reload.current();
    drawOnLoad.current = settings.drawOnLoad;
  }, [settings]);
  return /* @__PURE__ */ a3("div", { class: "fnc-settings-preview", children: [
    /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsPreview }),
    /* @__PURE__ */ a3("div", { class: "fnc-settings-preview-chart", ref: host }),
    /* @__PURE__ */ a3("small", { class: "fnc-toggle-hint", children: t3.settingsPreviewHint })
  ] });
}
var PREVIEW_SYMBOL = "__fnc_preview";
var PREVIEW_PRICE = 12500;
var FUNNEST_LOGO = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8B6CFF"/><stop offset="1" stop-color="#5A3BF0"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#g)"/><path d="M7 13.5C9.5 21.5 17 23.5 23.4 11.2" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><circle cx="24.6" cy="8.6" r="2.9" fill="#FFD43B"/></svg>'
)}`;
function demoBars(price, interval, count, volume) {
  const bars = [];
  const end = Math.floor(Date.now() / interval) * interval;
  let close = price * (1 + (Math.random() - 0.5) * 0.04);
  for (let i3 = count - 1; i3 >= 0; i3--) {
    const open = close;
    close = open * (1 + (Math.random() - 0.49) * 0.012);
    const high = Math.max(open, close) * (1 + Math.random() * 4e-3);
    const low = Math.min(open, close) * (1 - Math.random() * 4e-3);
    bars.push({ time: end - i3 * interval, open, high, low, close, volume: volume * (0.3 + Math.random() * 1.4) });
  }
  const shift = price - close;
  const won = (v3) => Math.round(v3 + shift);
  return bars.map((b) => ({ ...b, open: won(b.open), high: won(b.high), low: won(b.low), close: won(b.close) }));
}
function SplitSettings({ multi, timeLink, t: t3 }) {
  const m3 = useStore(multi.store);
  const [help, setHelp] = s2(false);
  return /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsSplitLayout }),
    /* @__PURE__ */ a3("div", { class: "fnc-tools-layouts fnc-settings-layouts", role: "radiogroup", "aria-label": t3.layout, children: LAYOUT_GROUPS.map((group) => /* @__PURE__ */ a3("div", { class: "fnc-layout-row", children: [
      /* @__PURE__ */ a3("span", { class: "fnc-layout-count", children: group[0].split("-")[0] }),
      group.map((id) => /* @__PURE__ */ a3("button", { type: "button", class: "fnc-layout-opt", role: "radio", "aria-checked": id === m3.layout, "aria-label": `${t3.layout} ${id}`, "data-layout": id, onClick: () => multi.setLayout(id), children: /* @__PURE__ */ a3(LayoutGlyph, { id }) }))
    ] })) }),
    /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsSplit }),
    SPLIT_SYNC.map(({ key, label, hint }) => /* @__PURE__ */ a3("label", { class: "fnc-row fnc-toggle-row", children: [
      /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: t3[label] }),
      /* @__PURE__ */ a3(Info, { text: t3[hint] }),
      /* @__PURE__ */ a3("input", { type: "checkbox", role: "switch", class: "fnc-switch", checked: m3.sync[key], onChange: (e3) => multi.setSync({ [key]: e3.currentTarget.checked }) })
    ] })),
    /* @__PURE__ */ a3("div", { class: "fnc-section fnc-section-info", children: [
      /* @__PURE__ */ a3("span", { children: t3.settingsTimeLink }),
      /* @__PURE__ */ a3("button", { type: "button", class: "fnc-info fnc-info-btn", "aria-expanded": help, "aria-label": t3.settingsTimeLinkHelp, "data-tip": help ? void 0 : t3.settingsTimeLinkHelp, onClick: () => setHelp(!help), children: /* @__PURE__ */ a3("svg", { width: "18", height: "18", viewBox: "0 0 18 18", "aria-hidden": "true", children: [
        /* @__PURE__ */ a3("circle", { cx: "9", cy: "5.6", r: "1.25", fill: "currentColor" }),
        /* @__PURE__ */ a3("rect", { x: "8", y: "7.9", width: "2", height: "5.6", rx: "1", fill: "currentColor" })
      ] }) })
    ] }),
    help && /* @__PURE__ */ a3("div", { class: "fnc-help", role: "note", children: [
      /* @__PURE__ */ a3("p", { children: t3.hintTimeLink }),
      /* @__PURE__ */ a3("dl", { children: TIME_LINK_CHOICES.map((c3) => /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("dt", { children: t3[c3.label] }),
        /* @__PURE__ */ a3("dd", { children: t3[c3.hint] })
      ] })) })
    ] }),
    /* @__PURE__ */ a3("div", { class: "fnc-seg fnc-settings-seg fnc-timelink-seg", role: "radiogroup", "aria-label": t3.settingsTimeLink, children: TIME_LINK_CHOICES.map(({ link, label, hint }) => /* @__PURE__ */ a3("button", { type: "button", role: "radio", "aria-checked": timeLink === link, "data-tip": t3[hint], onClick: () => multi.applySettings({ timeLink: link }), children: t3[label] })) })
  ] });
}
var SCOPE_KEY = "fnc-settings-scope";
var readScope = () => {
  try {
    return localStorage.getItem(SCOPE_KEY);
  } catch {
    return null;
  }
};
var writeScope = (v3) => {
  try {
    localStorage.setItem(SCOPE_KEY, v3);
  } catch {
  }
};
function useSplitCount(ctx) {
  const m3 = ctx.multi ? useStore(ctx.multi.store) : null;
  return m3 ? paneCount(LAYOUTS[m3.layout]) : 0;
}

// src/components/indicator-dialogs.tsx
function Dialog({ title, onClose, children, wide }) {
  const ref = _2(null);
  y2(() => {
    ref.current?.querySelector("input, button.fnc-sr-row")?.focus();
  }, []);
  return /* @__PURE__ */ a3("div", { class: "fnc-backdrop", onPointerDown: (e3) => e3.target === e3.currentTarget && onClose(), children: /* @__PURE__ */ a3(
    "div",
    {
      class: wide ? "fnc-dialog fnc-dialog-wide" : "fnc-dialog",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": title,
      ref,
      onKeyDown: (e3) => e3.key === "Escape" && onClose(),
      children: [
        /* @__PURE__ */ a3("div", { class: "fnc-dialog-head", children: [
          /* @__PURE__ */ a3("b", { children: title }),
          /* @__PURE__ */ a3("button", { class: "fnc-btn", "aria-label": "close", onClick: onClose, children: /* @__PURE__ */ a3(CloseIcon, {}) })
        ] }),
        children
      ]
    }
  ) });
}
var SEARCH_THRESHOLD = 8;
function paramsOnIndicator(def) {
  if (!Array.isArray(def.defaults.lines)) return void 0;
  return { lines: [{ period: def.type === "ema" ? 9 : 14, source: "close" }] };
}
function IndicatorOnPicker({ ctx, on }) {
  const { locale } = useStore(ctx.store);
  const t3 = stringsOf(ctx.store.get());
  const close = () => ctx.store.set({ dialog: null });
  const host = ctx.chart.indicatorLegend().find((i3) => i3.id === on);
  if (!host) return null;
  const defs = ctx.chart.indicatorsOnIndicator();
  return /* @__PURE__ */ a3(Dialog, { title: t3.addIndicatorOn, onClose: close, children: /* @__PURE__ */ a3("div", { class: "fnc-sr-list fnc-scroll", children: [
    /* @__PURE__ */ a3("div", { class: "fnc-sr-section", children: t3.onIndicatorSection.replace("{name}", host.title) }),
    defs.map((def) => /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-sr-row",
        onClick: () => {
          ctx.chart.addIndicatorOn(on, def.type, paramsOnIndicator(def));
          close();
        },
        children: /* @__PURE__ */ a3("span", { class: "fnc-sr-main", children: [
          /* @__PURE__ */ a3("span", { class: "fnc-sr-name", children: localize3(def.name, locale) }),
          /* @__PURE__ */ a3("span", { class: "fnc-sr-meta", children: localize3(def.description, locale) })
        ] })
      }
    ))
  ] }) });
}
function IndicatorPicker({ ctx }) {
  const { locale } = useStore(ctx.store);
  const t3 = stringsOf(ctx.store.get());
  const [query, setQuery] = s2("");
  const close = () => ctx.store.set({ dialog: null });
  const add = (type) => {
    ctx.chart.addIndicator(type);
    close();
  };
  const all = ctx.chart.indicatorDefinitions().filter((d3) => !d3.hidden);
  const q = query.trim().toLowerCase();
  const matches = (d3) => !q || [d3.type, ...Object.values(d3.name), localize3(d3.description, locale)].some((s3) => s3?.toLowerCase().includes(q));
  const volumeHidden = !ctx.chart.settings.volume && (!q || [t3.settingVolume, t3.volume, "volume"].some((s3) => s3.toLowerCase().includes(q)));
  const showVolume = () => {
    ctx.chart.setVolumeVisible(true);
    close();
  };
  const groups = [
    { label: locale === "ko" ? "\uAC00\uACA9 \uCC28\uD2B8\uC5D0 \uD45C\uC2DC" : "On price", defs: all.filter((d3) => d3.overlay && matches(d3)), volume: false },
    { label: locale === "ko" ? "\uC544\uB798 \uC601\uC5ED\uC5D0 \uD45C\uC2DC" : "Separate pane", defs: all.filter((d3) => !d3.overlay && matches(d3)), volume: volumeHidden }
  ].filter((g3) => g3.defs.length > 0 || g3.volume);
  const first = groups.find((g3) => g3.defs.length)?.defs[0];
  return /* @__PURE__ */ a3(Dialog, { title: t3.addIndicator, onClose: close, children: [
    all.length > SEARCH_THRESHOLD && /* @__PURE__ */ a3("div", { class: "fnc-search fnc-ind-search", children: /* @__PURE__ */ a3(
      "input",
      {
        value: query,
        placeholder: t3.searchIndicators,
        "aria-label": t3.searchIndicators,
        autocomplete: "off",
        onInput: (e3) => setQuery(e3.currentTarget.value),
        onKeyDown: (e3) => e3.key === "Enter" && first && add(first.type)
      }
    ) }),
    /* @__PURE__ */ a3("div", { class: "fnc-sr-list fnc-scroll", children: [
      groups.length === 0 && /* @__PURE__ */ a3("div", { class: "fnc-empty", children: t3.noResults }),
      groups.map(({ label, defs, volume }) => /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("div", { class: "fnc-sr-section", children: label }),
        volume && /* @__PURE__ */ a3("button", { class: "fnc-sr-row", onClick: showVolume, children: /* @__PURE__ */ a3("span", { class: "fnc-sr-main", children: [
          /* @__PURE__ */ a3("span", { class: "fnc-sr-name", children: t3.settingVolume }),
          /* @__PURE__ */ a3("span", { class: "fnc-sr-meta", children: t3.volumeDesc })
        ] }) }),
        defs.map((def) => {
          const type = def.type;
          return /* @__PURE__ */ a3("button", { class: "fnc-sr-row", onClick: () => add(type), children: /* @__PURE__ */ a3("span", { class: "fnc-sr-main", children: [
            /* @__PURE__ */ a3("span", { class: "fnc-sr-name", children: localize3(def.name, locale) }),
            /* @__PURE__ */ a3("span", { class: "fnc-sr-meta", children: localize3(def.description, locale) })
          ] }) });
        })
      ] }))
    ] })
  ] });
}
function Dialogs({ ctx }) {
  const { dialog } = useStore(ctx.store);
  if (dialog?.kind === "indicators") return dialog.on ? /* @__PURE__ */ a3(IndicatorOnPicker, { ctx, on: dialog.on }) : /* @__PURE__ */ a3(IndicatorPicker, { ctx });
  if (dialog?.kind === "indicatorSettings") return /* @__PURE__ */ a3(IndicatorSettings, { ctx, id: dialog.id, Dialog }, dialog.id);
  if (dialog?.kind === "chartSettings") return /* @__PURE__ */ a3(SettingsDialog, { ctx });
  if (dialog?.kind === "volumeSettings") return /* @__PURE__ */ a3(VolumeSettings, { ctx, Dialog });
  if (dialog?.kind === "goToDate") return dialog.replay ? /* @__PURE__ */ a3(ReplayDateDialog, { ctx }) : /* @__PURE__ */ a3(GoToDateDialog, { ctx });
  return null;
}

// src/components/interval-picker.tsx
import { derivedBase as derivedBase2, resolutionToMs as resolutionToMs3, tickCount } from "./core.js";
var GROUP_LABEL = {
  ticks: "intervalTicks",
  minutes: "intervalMinutes",
  hours: "intervalHours",
  days: "intervalDays"
};
var UNITS = [
  { id: "unitMinutes", of: (n2) => String(n2) },
  { id: "unitHours", of: (n2) => String(n2 * 60) },
  { id: "unitDays", of: (n2) => `${n2}D` },
  { id: "unitWeeks", of: (n2) => `${n2}W` },
  { id: "unitMonths", of: (n2) => `${n2}M` }
];
function IntervalPicker({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const [open, setOpen] = s2(false);
  const ref = _2(null);
  const menuRef = useKeepInView(open);
  y2(() => {
    if (!open) return;
    const onDown = (e3) => !ref.current?.contains(e3.target) && setOpen(false);
    const onKey = (e3) => e3.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const supported = s3.symbol?.supportedResolutions;
  const isSupported = (r3) => tickCount(r3) !== null ? !!supported?.includes(r3) : !supported || supported.includes(r3) || !!derivedBase2(r3, supported);
  const groups = ctx.intervalGroups.filter((g3) => g3.id !== "ticks" || g3.intervals.some(isSupported));
  const listed = new Set(ctx.intervalGroups.flatMap((g3) => g3.intervals));
  const custom = s3.customIntervals.filter((r3) => !listed.has(r3)).sort((a4, b) => resolutionToMs3(a4) - resolutionToMs3(b));
  const [amount, setAmount] = s2("2");
  const [unit, setUnit] = s2(1);
  const add = () => {
    const n2 = Math.floor(Number(amount));
    if (!(n2 >= 1 && n2 <= 999)) return;
    const r3 = UNITS[unit].of(n2);
    if (!listed.has(r3)) ctx.addCustomInterval(r3);
    select(r3);
  };
  const favorites = s3.favoriteIntervals;
  const byTime = (a4, b) => {
    const ta = tickCount(a4), tb = tickCount(b);
    if (ta !== null || tb !== null) return ta === null ? 1 : tb === null ? -1 : ta - tb;
    return resolutionToMs3(a4) - resolutionToMs3(b);
  };
  const chips = [.../* @__PURE__ */ new Set([...favorites, ...s3.resolution ? [s3.resolution] : []])].sort(byTime);
  const select = (r3) => {
    setOpen(false);
    ctx.selectResolution(r3);
  };
  const strip = _2(null);
  d2(() => {
    const el = strip.current;
    if (!el) return;
    const reveal = () => {
      const on = el.querySelector('[aria-pressed="true"]');
      if (!on || el.scrollWidth <= el.clientWidth) return;
      const left = on.offsetLeft - el.offsetLeft;
      if (left < el.scrollLeft) el.scrollLeft = left;
      else if (left + on.offsetWidth > el.scrollLeft + el.clientWidth) el.scrollLeft = left + on.offsetWidth - el.clientWidth;
    };
    reveal();
    const ro = new ResizeObserver(reveal);
    ro.observe(el);
    return () => ro.disconnect();
  }, [s3.resolution, chips.join(",")]);
  return /* @__PURE__ */ a3("div", { class: "fnc-interval-picker", ref, children: [
    /* @__PURE__ */ a3("div", { class: "fnc-intervals", ref: strip, children: chips.map((r3) => /* @__PURE__ */ a3(
      "button",
      {
        class: favorites.includes(r3) ? "fnc-chip" : "fnc-chip fnc-chip-extra",
        "aria-pressed": r3 === s3.resolution,
        disabled: !isSupported(r3),
        "data-tip": isSupported(r3) ? resolutionLabel(r3, s3.locale, "long") : t3.unsupportedInterval,
        onClick: () => select(r3),
        children: resolutionLabel(r3, s3.locale)
      }
    )) }),
    /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-btn fnc-btn-wide fnc-interval-trigger",
        "data-tip": t3.moreIntervals,
        "aria-label": t3.moreIntervals,
        "aria-haspopup": "menu",
        "aria-expanded": open,
        onClick: () => setOpen(!open),
        children: [
          /* @__PURE__ */ a3("b", { class: "fnc-interval-current", children: resolutionLabel(s3.resolution, s3.locale) }),
          /* @__PURE__ */ a3(ChevronDownIcon, {})
        ]
      }
    ),
    open && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-interval-menu", role: "menu", ref: menuRef, children: [
      groups.map((group) => /* @__PURE__ */ a3("div", { class: "fnc-menu-group", role: "group", "aria-label": t3[GROUP_LABEL[group.id]], children: [
        /* @__PURE__ */ a3("div", { class: "fnc-menu-title", children: t3[GROUP_LABEL[group.id]] }),
        group.intervals.map((r3) => {
          const favorite = s3.favoriteIntervals.includes(r3);
          const ok = isSupported(r3);
          return /* @__PURE__ */ a3("div", { class: `fnc-menu-row${favorite ? " is-favorite" : ""}`, children: [
            /* @__PURE__ */ a3(
              "button",
              {
                class: "fnc-menu-item",
                role: "menuitemradio",
                "aria-checked": r3 === s3.resolution,
                disabled: !ok,
                "data-tip": ok ? void 0 : t3.unsupportedInterval,
                onClick: () => select(r3),
                children: resolutionLabel(r3, s3.locale, "long")
              }
            ),
            /* @__PURE__ */ a3(
              "button",
              {
                class: "fnc-star",
                "aria-pressed": favorite,
                "aria-label": `${resolutionLabel(r3, s3.locale, "long")} ${favorite ? t3.removeFavorite : t3.addFavorite}`,
                "data-tip": favorite ? t3.removeFavorite : t3.addFavorite,
                onClick: () => ctx.toggleFavoriteInterval(r3),
                children: /* @__PURE__ */ a3(StarIcon, { filled: favorite })
              }
            )
          ] });
        })
      ] })),
      custom.length > 0 && /* @__PURE__ */ a3("div", { class: "fnc-menu-group", role: "group", "aria-label": t3.intervalCustom, children: [
        /* @__PURE__ */ a3("div", { class: "fnc-menu-title", children: t3.intervalCustom }),
        custom.map((r3) => {
          const favorite = s3.favoriteIntervals.includes(r3);
          const ok = isSupported(r3);
          return /* @__PURE__ */ a3("div", { class: `fnc-menu-row${favorite ? " is-favorite" : ""}`, children: [
            /* @__PURE__ */ a3("button", { class: "fnc-menu-item", role: "menuitemradio", "aria-checked": r3 === s3.resolution, disabled: !ok, "data-tip": ok ? void 0 : t3.unsupportedInterval, onClick: () => select(r3), children: resolutionLabel(r3, s3.locale, "long") }),
            /* @__PURE__ */ a3("button", { class: "fnc-star", "aria-pressed": favorite, "aria-label": `${resolutionLabel(r3, s3.locale, "long")} ${favorite ? t3.removeFavorite : t3.addFavorite}`, "data-tip": favorite ? t3.removeFavorite : t3.addFavorite, onClick: () => ctx.toggleFavoriteInterval(r3), children: /* @__PURE__ */ a3(StarIcon, { filled: favorite }) }),
            /* @__PURE__ */ a3("button", { class: "fnc-star fnc-interval-remove", "aria-label": `${resolutionLabel(r3, s3.locale, "long")} ${t3.removeInterval}`, "data-tip": t3.removeInterval, onClick: () => ctx.removeCustomInterval(r3), children: /* @__PURE__ */ a3(SmallCloseIcon, {}) })
          ] });
        })
      ] }),
      /* @__PURE__ */ a3(
        "form",
        {
          class: "fnc-interval-add",
          "aria-label": t3.customInterval,
          onSubmit: (e3) => {
            e3.preventDefault();
            add();
          },
          children: [
            /* @__PURE__ */ a3("div", { class: "fnc-menu-title", children: t3.customInterval }),
            /* @__PURE__ */ a3("div", { class: "fnc-interval-add-row", children: [
              /* @__PURE__ */ a3("input", { class: "fnc-input", type: "number", min: 1, max: 999, inputMode: "numeric", value: amount, "aria-label": t3.customInterval, onInput: (e3) => setAmount(e3.target.value) }),
              /* @__PURE__ */ a3("div", { class: "fnc-interval-units", role: "radiogroup", "aria-label": t3.customInterval, children: UNITS.map((u3, i3) => /* @__PURE__ */ a3("button", { type: "button", role: "radio", "aria-checked": unit === i3, class: unit === i3 ? "is-on" : void 0, onClick: () => setUnit(i3), children: t3[u3.id] })) }),
              /* @__PURE__ */ a3("button", { class: "fnc-btn fnc-interval-add-go", type: "submit", children: t3.addInterval })
            ] })
          ]
        }
      )
    ] })
  ] });
}

// src/components/slot.tsx
function Slot({ el, fixed = false }) {
  const ref = _2(null);
  d2(() => {
    ref.current?.appendChild(el);
    return () => el.remove();
  }, [el]);
  return /* @__PURE__ */ a3("div", { class: fixed ? "fnc-slot-host fnc-slot-host-fixed" : "fnc-slot-host", ref });
}

// src/components/symbol-avatar.tsx
function hue(text) {
  let h3 = 0;
  for (const ch of text) h3 = (h3 * 31 + ch.charCodeAt(0)) % 360;
  return h3;
}
function SymbolAvatar({ info, size = 24 }) {
  const [failed, setFailed] = s2(false);
  y2(() => setFailed(false), [info.logoUrl]);
  const style = { width: `${size}px`, height: `${size}px`, fontSize: `${Math.round(size * 0.46)}px` };
  if (info.logoUrl && !failed) {
    return /* @__PURE__ */ a3("img", { class: "fnc-avatar", src: info.logoUrl, alt: "", style, onError: () => setFailed(true) });
  }
  const h3 = hue(info.symbol);
  return /* @__PURE__ */ a3(
    "span",
    {
      class: "fnc-avatar fnc-avatar-initial",
      "aria-hidden": "true",
      style: { ...style, background: `hsl(${h3} 70% 50% / 0.16)`, color: `hsl(${h3} 60% 42%)` },
      children: (info.name || info.symbol).trim().charAt(0).toUpperCase()
    }
  );
}

// src/components/symbol-search.tsx
import { formatPrice, intlLocale as intlLocale3, localize as localize4 } from "./core.js";
var localizeMaybe = (text, locale) => text ? localize4(text, locale) : void 0;
var DEBOUNCE_MS = 150;
var RECENT_KEY2 = "recent-symbols";
var FAVORITE_KEY = "favorite-symbols";
var MAX_RECENT = 8;
var FIRST_ROWS = 40;
var MORE_ROWS = 80;
var displayCode = (symbol) => symbol.slice(symbol.lastIndexOf(":") + 1);
var toStored = (info) => JSON.parse(JSON.stringify({ ...info, tickSize: 0, price: void 0, changePercent: void 0, sparkline: void 0 }));
function Highlight({ text, query }) {
  const q = query.trim();
  if (!q) return /* @__PURE__ */ a3($, { children: text });
  const parts = [];
  const lower = text.toLowerCase();
  const needle = q.toLowerCase();
  let i3 = 0;
  for (let at = lower.indexOf(needle); at >= 0; at = lower.indexOf(needle, i3)) {
    if (at > i3) parts.push(text.slice(i3, at));
    parts.push(/* @__PURE__ */ a3("mark", { children: text.slice(at, at + q.length) }));
    i3 = at + q.length;
  }
  parts.push(text.slice(i3));
  return /* @__PURE__ */ a3($, { children: parts });
}
var sparkCache = /* @__PURE__ */ new Map();
var SPARK_TTL = 12e4;
var SPARK_DWELL_MS = 300;
function LazySparkline({ ctx, info, up }) {
  const ref = _2(null);
  const [values, setValues] = s2(info.sparkline ?? null);
  y2(() => {
    if (info.sparkline || !ctx.datafeed.getSparkline || !ref.current) return;
    let alive = true;
    const load = () => {
      let hit = sparkCache.get(info.symbol);
      if (!hit || Date.now() - hit.at > SPARK_TTL) {
        hit = { at: Date.now(), values: ctx.datafeed.getSparkline(info.symbol).catch(() => []) };
        sparkCache.set(info.symbol, hit);
      }
      void hit.values.then((v3) => alive && setValues(v3));
    };
    let timer;
    const io = new IntersectionObserver((entries) => {
      clearTimeout(timer);
      if (!entries.some((e3) => e3.isIntersecting)) return;
      timer = setTimeout(() => {
        io.disconnect();
        load();
      }, SPARK_DWELL_MS);
    });
    io.observe(ref.current);
    return () => {
      alive = false;
      clearTimeout(timer);
      io.disconnect();
    };
  }, [info.symbol]);
  return /* @__PURE__ */ a3("span", { ref, class: "fnc-sr-spark-slot", children: values && /* @__PURE__ */ a3(Sparkline, { values, up }) });
}
function Sparkline({ values, up }) {
  if (values.length < 2) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const w2 = 72;
  const h3 = 24;
  const points = values.map((v3, i3) => `${(i3 / (values.length - 1) * w2).toFixed(1)},${(h3 - 2 - (v3 - min) / (max - min || 1) * (h3 - 4)).toFixed(1)}`).join(" ");
  return /* @__PURE__ */ a3("svg", { class: `fnc-sr-spark ${up ? "fnc-up" : "fnc-down"}`, width: w2, height: h3, viewBox: `0 0 ${w2} ${h3}`, "aria-hidden": "true", children: /* @__PURE__ */ a3("polyline", { points, fill: "none", stroke: "currentColor", "stroke-width": "1.5", "stroke-linejoin": "round" }) });
}
function SymbolSearch({ ctx }) {
  const { locale, symbol: current, searchTarget } = useStore(ctx.store);
  const comparing = searchTarget === "compare";
  const t3 = stringsOf(ctx.store.get());
  const [query, setQuery] = s2("");
  const [category, setCategory] = s2(ctx.searchCategories[0]?.id ?? "all");
  const [view, setView] = s2({ kind: "all" });
  const [exchange, setExchange] = s2(null);
  const [results, setResults] = s2(null);
  const [loading, setLoading] = s2(true);
  const [pending, setPending] = s2(true);
  const [recent, setRecent] = s2(() => ctx.storage.get(RECENT_KEY2, []));
  const [favorites, setFavorites] = s2(() => ctx.storage.get(FAVORITE_KEY, []));
  const [active, setActive] = s2(0);
  const [limit, setLimit] = s2(FIRST_ROWS);
  const inputRef = _2(null);
  const listRef = _2(null);
  const endRef = _2(null);
  y2(() => inputRef.current?.focus(), []);
  y2(() => {
    let alive = true;
    setLoading(true);
    setPending(true);
    const id = setTimeout(() => {
      const feed = ctx.datafeed;
      const search = feed.searchSymbolsProgressive ? feed.searchSymbolsProgressive(query.trim(), (partial) => {
        if (!alive) return;
        setResults(partial);
        setLoading(false);
      }) : feed.searchSymbols?.(query.trim());
      search?.then((items) => alive && setResults(items)).catch(() => alive && setResults([])).finally(() => {
        if (!alive) return;
        setLoading(false);
        setPending(false);
      });
    }, DEBOUNCE_MS);
    return () => {
      alive = false;
      clearTimeout(id);
    };
  }, [query]);
  const matchCategory = ctx.searchCategories.find((c3) => c3.id === category)?.match ?? (() => true);
  const categoryOf = (info) => ctx.searchCategories.find((c3) => c3.id !== "all" && c3.match(info));
  const favoriteSet = A2(() => new Set(favorites.map((f4) => f4.symbol)), [favorites]);
  const isFavorite = (info) => favoriteSet.has(info.symbol);
  const filter = (list) => list.filter((i3) => matchCategory(i3) && (!exchange || i3.exchange === exchange));
  const exchanges = A2(() => {
    const counts = /* @__PURE__ */ new Map();
    for (const r3 of results ?? []) if (matchCategory(r3)) counts.set(r3.exchange, (counts.get(r3.exchange) ?? 0) + 1);
    const declared = ctx.searchExchanges.map((e3) => ({ ...e3, count: counts.get(e3.name) }));
    const others = [...counts.entries()].filter(([name]) => !ctx.searchExchanges.some((e3) => e3.name === name)).sort((a4, b) => b[1] - a4[1]).map(([name, count]) => ({ name, label: void 0, logoUrl: void 0, count }));
    return [...declared, ...others];
  }, [results, category]);
  const q = query.trim().toLowerCase();
  const favoriteRows = filter(favorites).filter((f4) => !q || f4.name.toLowerCase().includes(q) || f4.symbol.toLowerCase().includes(q));
  const showRecent = view.kind === "all" && !q && recent.length > 0;
  const recentRows = showRecent ? filter(recent) : [];
  const allResults = view.kind === "favorites" ? favoriteRows : filter(results ?? []);
  const preview = ctx.searchPreviewPerExchange;
  const more = /* @__PURE__ */ new Map();
  let resultRows = allResults;
  if (preview > 0 && view.kind === "all" && !exchange) {
    const seen = /* @__PURE__ */ new Map();
    const total = /* @__PURE__ */ new Map();
    for (const r3 of allResults) total.set(r3.exchange, (total.get(r3.exchange) ?? 0) + 1);
    resultRows = [];
    for (const r3 of allResults) {
      const n2 = (seen.get(r3.exchange) ?? 0) + 1;
      seen.set(r3.exchange, n2);
      if (n2 > preview) continue;
      resultRows.push(r3);
      if (n2 === preview && (total.get(r3.exchange) ?? 0) > preview) more.set(resultRows.length - 1, { exchange: r3.exchange, count: total.get(r3.exchange) });
    }
  }
  const rows = [...recentRows, ...resultRows];
  const shownRows = resultRows.length > limit ? resultRows.slice(0, limit) : resultRows;
  const exchangeLabel = (name) => localizeMaybe(ctx.searchExchanges.find((e3) => e3.name === name)?.label, locale) ?? name;
  y2(() => setActive(0), [query, category, exchange, view, results]);
  y2(() => {
    setLimit(FIRST_ROWS);
    if (listRef.current) listRef.current.scrollTop = 0;
  }, [query, category, exchange, view]);
  const hasMore = resultRows.length > limit;
  y2(() => {
    const end = endRef.current;
    if (!hasMore || !end) return;
    const io = new IntersectionObserver((entries) => entries.some((e3) => e3.isIntersecting) && setLimit((l3) => l3 + MORE_ROWS), {
      root: listRef.current,
      rootMargin: "0px 0px 600px 0px"
    });
    io.observe(end);
    return () => io.disconnect();
  }, [hasMore, limit]);
  const scrollToActive = _2(false);
  y2(() => {
    if (active - recentRows.length >= limit - 1) {
      scrollToActive.current = true;
      setLimit(active - recentRows.length + MORE_ROWS);
    } else listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);
  y2(() => {
    if (!scrollToActive.current) return;
    scrollToActive.current = false;
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [limit]);
  const close = () => ctx.setSearchOpen(false);
  const save = (key, next, set) => {
    set(next);
    ctx.storage.set(key, next);
  };
  const toggleFavorite = (info) => save(FAVORITE_KEY, isFavorite(info) ? favorites.filter((f4) => f4.symbol !== info.symbol) : [...favorites, toStored(info)], setFavorites);
  const choose = (info) => {
    if (!info) return;
    save(RECENT_KEY2, [toStored(info), ...recent.filter((r3) => r3.symbol !== info.symbol)].slice(0, MAX_RECENT), setRecent);
    close();
    if (comparing) ctx.chart.addCompare(info.symbol).catch((error) => console.error("funnest-charts: compare failed", error));
    else ctx.selectSymbol(info.symbol);
  };
  const onKeyDown = (e3) => {
    const count = rows.length;
    if (e3.key === "Escape") close();
    else if (e3.key === "ArrowDown" && count) setActive((a4) => (a4 + 1) % count);
    else if (e3.key === "ArrowUp" && count) setActive((a4) => (a4 - 1 + count) % count);
    else if (e3.key === "Enter") choose(rows[active]);
    else if (e3.key === "Backspace" && !query && exchange) setExchange(null);
    else return;
    e3.preventDefault();
  };
  const row2 = (info, index, isRecent) => {
    const cat = categoryOf(info);
    const fav = isFavorite(info);
    const change = info.changePercent ?? 0;
    const up = change >= 0;
    const trend = change > 0 ? "fnc-up" : change < 0 ? "fnc-down" : "fnc-flat";
    return /* @__PURE__ */ a3(
      "div",
      {
        class: "fnc-sr-row",
        role: "option",
        "aria-selected": index === active,
        "data-index": index,
        onPointerMove: () => setActive(index),
        onClick: () => choose(info),
        children: [
          /* @__PURE__ */ a3(
            "button",
            {
              class: `fnc-sr-star${fav ? " is-on" : ""}`,
              "aria-pressed": fav,
              "aria-label": `${info.name} ${fav ? t3.removeFavorite : t3.addFavorite}`,
              "data-tip": fav ? t3.removeFavorite : t3.addFavorite,
              onClick: (e3) => {
                e3.stopPropagation();
                toggleFavorite(info);
              },
              children: /* @__PURE__ */ a3(StarIcon, { filled: fav })
            }
          ),
          ctx.showLogo && /* @__PURE__ */ a3(SymbolAvatar, { info, size: 32 }),
          /* @__PURE__ */ a3("span", { class: "fnc-sr-main", children: [
            /* @__PURE__ */ a3("span", { class: "fnc-sr-name", children: [
              /* @__PURE__ */ a3(Highlight, { text: info.name, query }),
              current?.symbol === info.symbol && /* @__PURE__ */ a3("span", { class: "fnc-sr-current", children: t3.current })
            ] }),
            /* @__PURE__ */ a3("span", { class: "fnc-sr-meta", children: [
              /* @__PURE__ */ a3(Highlight, { text: displayCode(info.symbol), query }),
              " \xB7 ",
              info.exchange,
              cat && ` \xB7 ${localize4(cat.label, locale)}`
            ] })
          ] }),
          (info.sparkline || ctx.datafeed.getSparkline) && /* @__PURE__ */ a3(LazySparkline, { ctx, info, up }, info.symbol),
          info.price !== void 0 && /* @__PURE__ */ a3("span", { class: "fnc-sr-quote", children: [
            /* @__PURE__ */ a3("b", { children: formatPrice(info.price, info.pricePrecision) }),
            info.changePercent !== void 0 && /* @__PURE__ */ a3("span", { class: trend, children: [
              change > 0 ? "\u2191 " : change < 0 ? "\u2193 " : "",
              Math.abs(info.changePercent).toFixed(2),
              "%"
            ] })
          ] }),
          isRecent && /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-ind-btn",
              "aria-label": `${info.name} ${t3.removeRecent}`,
              "data-tip": t3.removeRecent,
              onClick: (e3) => {
                e3.stopPropagation();
                save(RECENT_KEY2, recent.filter((r3) => r3.symbol !== info.symbol), setRecent);
              },
              children: /* @__PURE__ */ a3(SmallCloseIcon, {})
            }
          )
        ]
      },
      (isRecent ? "recent:" : "") + info.symbol
    );
  };
  const sideItem = (label, selected, onClick, extra, logoUrl) => /* @__PURE__ */ a3("button", { class: "fnc-sr-side-item", "aria-pressed": selected, onClick, children: [
    logoUrl !== void 0 && (logoUrl ? /* @__PURE__ */ a3("img", { class: "fnc-sr-side-logo", src: logoUrl, alt: "", "aria-hidden": "true" }) : /* @__PURE__ */ a3("i", { class: "fnc-sr-side-logo", "aria-hidden": "true" })),
    /* @__PURE__ */ a3("span", { children: label }),
    extra
  ] });
  return /* @__PURE__ */ a3("div", { class: "fnc-backdrop", onPointerDown: (e3) => e3.target === e3.currentTarget && close(), children: /* @__PURE__ */ a3("div", { class: "fnc-dialog fnc-search-dialog", role: "dialog", "aria-modal": "true", "aria-label": comparing ? t3.compareSymbol : t3.searchSymbol, onKeyDown, children: [
    /* @__PURE__ */ a3("div", { class: "fnc-search", children: [
      /* @__PURE__ */ a3(SearchIcon, {}),
      exchange && /* @__PURE__ */ a3("span", { class: "fnc-chip-token", children: [
        exchange,
        /* @__PURE__ */ a3("button", { "aria-label": `${exchange} ${t3.cancel}`, onClick: () => setExchange(null), children: /* @__PURE__ */ a3(SmallCloseIcon, {}) })
      ] }),
      /* @__PURE__ */ a3(
        "input",
        {
          ref: inputRef,
          value: query,
          placeholder: comparing ? t3.compareSymbol : t3.searchPlaceholder,
          role: "combobox",
          "aria-expanded": "true",
          "aria-controls": "fnc-search-results",
          autocomplete: "off",
          spellcheck: false,
          onInput: (e3) => setQuery(e3.currentTarget.value)
        }
      ),
      query && /* @__PURE__ */ a3("button", { class: "fnc-ind-btn", "aria-label": t3.cancel, onClick: () => (setQuery(""), inputRef.current?.focus()), children: /* @__PURE__ */ a3(SmallCloseIcon, {}) }),
      /* @__PURE__ */ a3("button", { class: "fnc-kbd fnc-kbd-btn fnc-hide-mobile", "aria-label": t3.close, "data-tip": t3.close, onClick: close, children: "ESC" })
    ] }),
    /* @__PURE__ */ a3("div", { class: "fnc-tabs", role: "tablist", children: ctx.searchCategories.map((c3) => /* @__PURE__ */ a3("button", { class: "fnc-tab", role: "tab", "aria-selected": c3.id === category, onClick: () => setCategory(c3.id), children: localize4(c3.label, locale) })) }),
    /* @__PURE__ */ a3("div", { class: "fnc-sr-body", children: [
      /* @__PURE__ */ a3("nav", { class: "fnc-sr-side fnc-scroll", "aria-label": t3.searchSymbol, children: [
        /* @__PURE__ */ a3("div", { class: "fnc-sr-side-title", children: t3.browse }),
        sideItem(t3.allSymbols, view.kind === "all" && !exchange, () => (setView({ kind: "all" }), setExchange(null))),
        sideItem(t3.favorites, view.kind === "favorites", () => (setView({ kind: "favorites" }), setExchange(null)), /* @__PURE__ */ a3("em", { children: favorites.length || "" })),
        exchanges.length > 0 && /* @__PURE__ */ a3("div", { class: "fnc-sr-side-title", children: t3.exchanges }),
        exchanges.map(
          (x3) => sideItem(
            localizeMaybe(x3.label, locale) ?? x3.name,
            exchange === x3.name,
            () => (setView({ kind: "all" }), setExchange(exchange === x3.name ? null : x3.name)),
            /* @__PURE__ */ a3("em", { children: x3.count ?? (pending ? "" : 0) }),
            ctx.searchExchanges.length ? x3.logoUrl ?? "" : void 0
          )
        )
      ] }),
      /* @__PURE__ */ a3("div", { class: "fnc-sr-list fnc-scroll", id: "fnc-search-results", role: "listbox", ref: listRef, children: [
        recentRows.length > 0 && /* @__PURE__ */ a3("div", { class: "fnc-sr-section", children: [
          /* @__PURE__ */ a3("span", { children: t3.recentSearches }),
          /* @__PURE__ */ a3("button", { class: "fnc-link", onClick: () => save(RECENT_KEY2, [], setRecent), children: t3.clearRecent })
        ] }),
        recentRows.map((info, i3) => row2(info, i3, true)),
        (recentRows.length > 0 || view.kind === "favorites") && /* @__PURE__ */ a3("div", { class: "fnc-sr-section", children: view.kind === "favorites" ? t3.favorites : t3.symbols }),
        loading && !results && view.kind === "all" ? Array.from({ length: 6 }, () => /* @__PURE__ */ a3("div", { class: "fnc-sr-skeleton", "aria-hidden": "true" })) : shownRows.map((info, i3) => {
          const m3 = more.get(i3);
          return m3 ? /* @__PURE__ */ a3($, { children: [
            row2(info, recentRows.length + i3, false),
            /* @__PURE__ */ a3("button", { class: "fnc-sr-more", onClick: () => (setView({ kind: "all" }), setExchange(m3.exchange)), children: t3.showAllIn.replace("{exchange}", exchangeLabel(m3.exchange)).replace("{n}", m3.count.toLocaleString(intlLocale3(locale))) })
          ] }, info.symbol) : row2(info, recentRows.length + i3, false);
        }),
        hasMore && /* @__PURE__ */ a3("div", { ref: endRef, class: "fnc-sr-end", "aria-hidden": "true" }),
        !loading && rows.length === 0 && /* @__PURE__ */ a3("div", { class: "fnc-empty", children: view.kind === "favorites" && favorites.length === 0 ? t3.noFavorites : t3.noResults })
      ] })
    ] }),
    /* @__PURE__ */ a3("div", { class: "fnc-sr-footer", children: [
      /* @__PURE__ */ a3("span", { children: [
        /* @__PURE__ */ a3("kbd", { class: "fnc-kbd", children: "\u2191\u2193" }),
        " ",
        t3.navigate
      ] }),
      /* @__PURE__ */ a3("span", { children: [
        /* @__PURE__ */ a3("kbd", { class: "fnc-kbd", children: "\u21B5" }),
        " ",
        t3.openAction
      ] }),
      /* @__PURE__ */ a3("button", { class: "fnc-sr-foot-btn", onClick: close, children: [
        /* @__PURE__ */ a3("kbd", { class: "fnc-kbd", children: "ESC" }),
        " ",
        t3.close
      ] }),
      /* @__PURE__ */ a3("span", { class: "fnc-spacer" }),
      ctx.searchHotkey && /* @__PURE__ */ a3("span", { children: [
        /* @__PURE__ */ a3("kbd", { class: "fnc-kbd", children: [
          /Mac|iPhone|iPad/.test(navigator.platform) ? "\u2318" : "Ctrl",
          " + K"
        ] }),
        " ",
        t3.searchSymbol
      ] })
    ] })
  ] }) });
}

// src/components/tools-menu.tsx
var TYPES = [
  { type: "candles", label: "candles", icon: CandlesIcon },
  { type: "hollow", label: "hollowCandles", icon: HollowCandlesIcon },
  { type: "heikin", label: "heikinAshi", icon: HeikinAshiIcon },
  { type: "bars", label: "ohlcBars", icon: OhlcBarsIcon },
  { type: "line", label: "line", icon: LineChartIcon },
  { type: "step", label: "stepLine", icon: StepLineIcon },
  { type: "baseline", label: "baseline", icon: BaselineIcon },
  { type: "area", label: "area", icon: AreaChartIcon },
  { type: "volumeCandles", label: "volumeCandles", icon: VolumeCandlesIcon },
  { type: "footprint", label: "footprint", icon: FootprintIcon },
  { type: "renko", label: "renko", icon: RenkoIcon },
  { type: "kagi", label: "kagi", icon: KagiIcon },
  { type: "lineBreak", label: "lineBreak", icon: LineBreakIcon },
  { type: "pnf", label: "pointFigure", icon: PointFigureIcon }
];
var SCALES2 = [
  { mode: "normal", label: "scaleNormal" },
  { mode: "percent", label: "scalePercent" },
  { mode: "indexed", label: "scaleIndexedShort" },
  { mode: "log", label: "scaleLog" }
];
var SYNC_KEYS = [
  { key: "crosshair", label: "syncCrosshair" },
  { key: "symbol", label: "syncSymbol" },
  { key: "interval", label: "syncInterval" },
  { key: "indicators", label: "syncIndicators" }
];
function Fold({ label, open, onToggle, children }) {
  return /* @__PURE__ */ a3("button", { type: "button", class: "fnc-tools-section fnc-tools-fold", "aria-expanded": open, onClick: onToggle, children: [
    /* @__PURE__ */ a3("span", { children: label }),
    /* @__PURE__ */ a3("span", { class: "fnc-tools-fold-now", children }),
    /* @__PURE__ */ a3(ChevronDownIcon, {})
  ] });
}
function LayoutSection({ ctx, multi, close, open, onToggle }) {
  const s3 = useStore(ctx.store);
  const m3 = useStore(multi.store);
  const t3 = stringsOf(s3);
  return /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3(Fold, { label: t3.layout, open, onToggle, children: /* @__PURE__ */ a3(LayoutGlyph, { id: m3.layout }) }),
    open && /* @__PURE__ */ a3($, { children: /* @__PURE__ */ a3("div", { class: "fnc-tools-layouts", children: LAYOUT_GROUPS.map((group) => /* @__PURE__ */ a3("div", { class: "fnc-layout-row", children: [
      /* @__PURE__ */ a3("span", { class: "fnc-layout-count", children: group[0].split("-")[0] }),
      group.map((id) => /* @__PURE__ */ a3(
        "button",
        {
          class: "fnc-layout-opt",
          role: "menuitemradio",
          "aria-checked": id === m3.layout,
          "aria-label": `${t3.layout} ${id}`,
          "data-layout": id,
          onClick: () => {
            multi.setLayout(id);
            close();
          },
          children: /* @__PURE__ */ a3(LayoutGlyph, { id })
        }
      ))
    ] })) }) })
  ] });
}
function SyncSection({ ctx, multi, open, onToggle }) {
  const s3 = useStore(ctx.store);
  const m3 = useStore(multi.store);
  const t3 = stringsOf(s3);
  const on = SYNC_KEYS.filter(({ key }) => m3.sync[key]).map(({ label }) => t3[label]);
  const now = on.length === 0 ? t3.syncOff : on.length <= 2 ? on.join(" \xB7 ") : `${on[0]} +${on.length - 1}`;
  return /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3(Fold, { label: t3.sync, open, onToggle, children: now }),
    open && /* @__PURE__ */ a3($, { children: SYNC_KEYS.map(({ key, label }) => /* @__PURE__ */ a3("button", { class: "fnc-menu-item fnc-sync-item", role: "menuitemcheckbox", "aria-checked": m3.sync[key], onClick: () => multi.setSync({ [key]: !m3.sync[key] }), children: [
      /* @__PURE__ */ a3("span", { children: t3[label] }),
      /* @__PURE__ */ a3("span", { class: "fnc-switch", "data-on": m3.sync[key] ? "true" : "false", "aria-hidden": "true" })
    ] })) })
  ] });
}
function ToolsMenu({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const [open, setOpen] = s2(false);
  const [typesOpen, setTypesOpen] = s2(false);
  const [layoutOpen, setLayoutOpen] = s2(false);
  const [syncOpen, setSyncOpen] = s2(false);
  const [scaleOpen, setScaleOpen] = s2(false);
  const [scale, setScale] = s2(ctx.chart.settings.priceScale);
  const ref = _2(null);
  const menuRef = useKeepInView(open);
  const canSearch = typeof ctx.datafeed.searchSymbols === "function";
  const close = () => setOpen(false);
  y2(() => ctx.chart.on("settingsChange", (settings) => setScale(settings.priceScale)), [ctx.chart]);
  y2(() => {
    if (!open) return;
    const onDown = (e3) => !ref.current?.contains(e3.target) && setOpen(false);
    const onKey = (e3) => e3.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const item = (cls, label, icon, onClick, opts = {}) => /* @__PURE__ */ a3(
    "button",
    {
      class: `fnc-menu-item fnc-tools-item ${cls}`,
      role: "menuitem",
      disabled: opts.disabled,
      "aria-pressed": opts.pressed,
      onClick: () => {
        close();
        onClick();
      },
      children: [
        icon,
        /* @__PURE__ */ a3("span", { children: label })
      ]
    }
  );
  return /* @__PURE__ */ a3("div", { class: "fnc-menu-wrap fnc-tools-wrap", ref, children: [
    /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-btn fnc-btn-wide fnc-btn-label fnc-btn-tools",
        "data-tip": t3.tools,
        "aria-label": t3.tools,
        "aria-haspopup": "menu",
        "aria-expanded": open,
        "aria-pressed": s3.replay.active || s3.replay.selecting || s3.compares.length > 0,
        onClick: () => setOpen(!open),
        children: [
          /* @__PURE__ */ a3(ToolsIcon, {}),
          /* @__PURE__ */ a3("span", { children: t3.tools }),
          /* @__PURE__ */ a3(ChevronDownIcon, {})
        ]
      }
    ),
    open && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-tools-menu", role: "menu", "aria-label": t3.tools, ref: menuRef, children: [
      /* @__PURE__ */ a3(Fold, { label: t3.chartType, open: typesOpen, onToggle: () => setTypesOpen(!typesOpen), children: (() => {
        const now = TYPES.find((x3) => x3.type === s3.chartType) ?? TYPES[0];
        return /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3(now.icon, {}),
          t3[now.label]
        ] });
      })() }),
      typesOpen && /* @__PURE__ */ a3("div", { class: "fnc-seg fnc-tools-seg", role: "radiogroup", "aria-label": t3.chartType, "data-count": TYPES.length, children: TYPES.map(({ type, label, icon: Icon2 }) => /* @__PURE__ */ a3(
        "button",
        {
          type: "button",
          role: "radio",
          "aria-checked": s3.chartType === type,
          "data-type": type,
          onClick: () => {
            ctx.chart.setChartType(type);
            ctx.store.set({ chartType: type });
          },
          children: [
            /* @__PURE__ */ a3(Icon2, {}),
            /* @__PURE__ */ a3("span", { children: t3[label] })
          ]
        }
      )) }),
      ctx.multi && /* @__PURE__ */ a3(LayoutSection, { ctx, multi: ctx.multi, close, open: layoutOpen, onToggle: () => setLayoutOpen(!layoutOpen) }),
      ctx.multi && /* @__PURE__ */ a3(SyncSection, { ctx, multi: ctx.multi, open: syncOpen, onToggle: () => setSyncOpen(!syncOpen) }),
      /* @__PURE__ */ a3(Fold, { label: t3.settingsScale, open: scaleOpen, onToggle: () => setScaleOpen(!scaleOpen), children: t3[(SCALES2.find((x3) => x3.mode === scale) ?? SCALES2[0]).label] }),
      scaleOpen && /* @__PURE__ */ a3("div", { class: "fnc-seg fnc-tools-seg", role: "radiogroup", "aria-label": t3.settingsScale, children: SCALES2.map(({ mode, label }) => /* @__PURE__ */ a3("button", { type: "button", role: "radio", "aria-checked": scale === mode, onClick: () => ctx.chart.setSettings({ priceScale: mode }), children: /* @__PURE__ */ a3("span", { children: t3[label] }) })) }),
      /* @__PURE__ */ a3("div", { class: "fnc-tools-sep" }),
      canSearch && item("fnc-btn-compare", t3.compareSymbol, /* @__PURE__ */ a3(CompareIcon, {}), () => ctx.setSearchOpen(true, "compare"), {
        disabled: s3.compares.length >= 5
      }),
      item(
        "fnc-btn-replay",
        s3.replay.active ? t3.replayExit : t3.replay,
        /* @__PURE__ */ a3(ReplayIcon, {}),
        () => s3.replay.active ? ctx.chart.stopReplay() : ctx.chart.setReplaySelecting(true),
        // Renko · Kagi · P&F · line break · 볼륨 풋프린트 don't replay (as TradingView's).
        { pressed: s3.replay.active || s3.replay.selecting, disabled: !s3.replay.active && !s3.replay.supported }
      ),
      !s3.replay.active && !s3.replay.supported && /* @__PURE__ */ a3("p", { class: "fnc-tools-note", children: t3.replayUnsupported }),
      item("fnc-btn-screenshot", t3.screenshot, /* @__PURE__ */ a3(CameraIcon, {}), ctx.screenshot),
      /* @__PURE__ */ a3("div", { class: "fnc-tools-sep" }),
      (ctx.toolsMenuItems?.(ctx.chart) ?? []).map(
        (extra) => item(
          "fnc-tools-app",
          extra.label,
          // The app's own SVG markup (it's the app's string, not user input).
          /* @__PURE__ */ a3("span", { class: "fnc-tools-icon", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: extra.icon ?? "" } }),
          () => extra.onSelect(ctx.chart),
          { disabled: extra.disabled ?? false }
        )
      ),
      item("fnc-btn-settings", t3.chartSettingsMore, /* @__PURE__ */ a3(SettingsIcon, {}), () => ctx.store.set({ dialog: { kind: "chartSettings" } }))
    ] })
  ] });
}

// src/components/toolbar.tsx
function Toolbar({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const canSearch = typeof ctx.datafeed.searchSymbols === "function";
  return /* @__PURE__ */ a3("div", { class: "fnc-toolbar", role: "toolbar", children: [
    /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-symbol",
        disabled: !canSearch,
        "data-tip": canSearch ? t3.searchSymbol : void 0,
        "aria-haspopup": "dialog",
        onClick: () => ctx.setSearchOpen(true, "symbol"),
        children: [
          ctx.showLogo && s3.symbol ? /* @__PURE__ */ a3(SymbolAvatar, { info: s3.symbol, size: 24 }) : canSearch && /* @__PURE__ */ a3("span", { class: "fnc-icon", children: /* @__PURE__ */ a3(SearchIcon, {}) }),
          /* @__PURE__ */ a3("span", { class: "fnc-symbol-name", children: s3.symbol?.name ?? "\u2014" }),
          canSearch && ctx.showLogo && /* @__PURE__ */ a3("span", { class: "fnc-icon", children: /* @__PURE__ */ a3(ChevronDownIcon, {}) })
        ]
      }
    ),
    /* @__PURE__ */ a3("div", { class: "fnc-sep" }),
    /* @__PURE__ */ a3(IntervalPicker, { ctx }),
    /* @__PURE__ */ a3(Slot, { el: ctx.slots.toolbar }),
    /* @__PURE__ */ a3("div", { class: "fnc-spacer" }),
    /* @__PURE__ */ a3("div", { class: "fnc-tools", children: [
      /* @__PURE__ */ a3(
        "button",
        {
          class: "fnc-btn fnc-btn-wide fnc-btn-label fnc-btn-indicators",
          "data-tip": t3.addIndicator,
          "aria-label": t3.addIndicator,
          "aria-haspopup": "dialog",
          onClick: () => ctx.onIndicatorsClick ? ctx.onIndicatorsClick(ctx.chart) : ctx.store.set({ dialog: { kind: "indicators" } }),
          children: [
            /* @__PURE__ */ a3(IndicatorIcon, {}),
            /* @__PURE__ */ a3("span", { children: t3.indicators })
          ]
        }
      ),
      /* @__PURE__ */ a3(ToolsMenu, { ctx })
    ] }),
    /* @__PURE__ */ a3("div", { class: "fnc-sep" }),
    ctx.drawingToolbar && /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-btn fnc-btn-drawbar",
        "data-tip": t3.drawingTools,
        "aria-label": t3.drawingTools,
        "aria-pressed": s3.drawbarOpen || s3.drawingTool !== null,
        onClick: () => ctx.store.set({ drawbarOpen: !s3.drawbarOpen }),
        children: /* @__PURE__ */ a3(PencilIcon, {})
      }
    ),
    /* @__PURE__ */ a3(Slot, { el: ctx.slots.toolbarEnd, fixed: true }),
    /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-btn fnc-btn-fullscreen",
        "data-tip": s3.fullscreen ? t3.exitFullscreen : t3.fullscreen,
        "aria-label": s3.fullscreen ? t3.exitFullscreen : t3.fullscreen,
        onClick: ctx.toggleFullscreen,
        children: s3.fullscreen ? /* @__PURE__ */ a3(CollapseIcon, {}) : /* @__PURE__ */ a3(ExpandIcon, {})
      }
    ),
    s3.searchOpen && canSearch && /* @__PURE__ */ a3(SymbolSearch, { ctx }),
    /* @__PURE__ */ a3(Dialogs, { ctx })
  ] });
}

// src/pane.tsx
import { browserLocale, createChart } from "./core.js";

// src/components/overlay.tsx
import { delayLabel, formatCompact, formatPrice as formatPrice3 } from "./core.js";

// src/components/menu-icon.tsx
var GLYPHS = {
  alert: "bell",
  // 주문 만들기: a long and a short.
  order: "arrows-diff",
  date: "calendar",
  reset: "refresh",
  undo: "arrow-back-up",
  redo: "arrow-forward-up",
  // 이동 관성: something gliding.
  smooth: "wind",
  lock: "lock",
  // 가격 · 봉 비율 고정.
  ratio: "aspect-ratio",
  settings: "settings",
  eye: "eye",
  clock: "clock",
  // 가격 복사.
  copy: "copy",
  // 이 칸 자동 맞춤: fit the pane top to bottom.
  fit: "arrows-vertical",
  // 이 칸 전체 화면 / 전체 화면 닫기.
  maximize: "arrows-maximize",
  minimize: "arrows-minimize"
};
function MenuIcon({ name }) {
  return /* @__PURE__ */ a3("span", { class: "fnc-menu-icon", children: name === "line" ? /* @__PURE__ */ a3(HorizontalLineIcon, {}) : /* @__PURE__ */ a3(Tabler, { name: GLYPHS[name], size: 16 }) });
}

// src/components/context-menu.tsx
var MARGIN3 = 8;
function ContextMenu({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const [target, setTarget] = s2(null);
  const ref = _2(null);
  y2(() => ctx.chart.on("contextMenu", setTarget), [ctx.chart]);
  y2(() => {
    if (!target) return;
    const close = () => setTarget(null);
    const onDown = (e3) => !ref.current?.contains(e3.target) && close();
    const onKey = (e3) => e3.key === "Escape" && close();
    document.addEventListener("pointerdown", onDown, true);
    document.addEventListener("keydown", onKey);
    window.addEventListener("wheel", close, { passive: true });
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", onDown, true);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", close);
      window.removeEventListener("resize", close);
    };
  }, [target]);
  d2(() => {
    const el = ref.current;
    const stage = el?.closest(".fnc-stage");
    if (!el || !target || !stage) return;
    const w2 = el.offsetWidth;
    const h3 = el.offsetHeight;
    const { width, height } = stage.getBoundingClientRect();
    const x3 = target.x + w2 + MARGIN3 > width ? Math.max(MARGIN3, target.x - w2) : target.x;
    const y3 = target.y + h3 + MARGIN3 > height ? Math.max(MARGIN3, target.y - h3) : target.y;
    el.style.transform = `translate(${Math.round(x3)}px, ${Math.round(y3)}px)`;
  }, [target]);
  if (!target) return null;
  const mac = /Mac|iPhone|iPad/.test(navigator.platform);
  const mod = mac ? "\u2318" : "Ctrl+";
  const extra = ctx.contextMenuItems?.({ ...target, chart: ctx.chart }) ?? [];
  const items = [
    { label: t3.undo, icon: "undo", ...ctx.keyboardShortcuts ? { shortcut: `${mod}Z` } : {}, disabled: !s3.canUndo, onSelect: () => ctx.chart.undo() },
    { label: t3.redo, icon: "redo", ...ctx.keyboardShortcuts ? { shortcut: `${mod}${mac ? "\u21E7" : "Shift+"}Z` } : {}, disabled: !s3.canRedo, onSelect: () => ctx.chart.redo() },
    "separator",
    ...extra.length ? [...extra, "separator"] : []
  ];
  const { lockView } = ctx.chart.settings;
  items.push(
    { label: t3.goToDateMore, icon: "date", onSelect: () => ctx.store.set({ dialog: { kind: "goToDate" } }) },
    { label: t3.lockView, icon: "lock", checked: lockView, onSelect: () => ctx.chart.setSettings({ lockView: !lockView }) }
  );
  if (target.pane !== "main") {
    const pane = target.pane;
    const auto = ctx.chart.paneAutoScale(pane);
    items.push({ label: t3.paneAutoScale, icon: "fit", checked: auto, disabled: lockView, onSelect: () => ctx.chart.setPaneAutoScale(pane, !auto) });
  }
  const big = ctx.chart.maximizedPane;
  if (big !== null) items.push({ label: t3.restoreLowerPane, icon: "minimize", checked: true, onSelect: () => ctx.chart.maximizePane(null) });
  else if (target.pane !== "main") {
    const pane = target.pane;
    items.push({ label: t3.maximizeLowerPane, icon: "maximize", onSelect: () => ctx.chart.maximizePane(pane) });
  }
  items.push(
    "separator",
    { label: t3.resetChart, icon: "reset", disabled: lockView, onSelect: () => ctx.chart.resetView() },
    { label: t3.chartSettingsMore, icon: "settings", onSelect: () => ctx.store.set({ dialog: { kind: "chartSettings" } }) }
  );
  return /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-ctx-menu", role: "menu", ref, onContextMenu: (e3) => e3.preventDefault(), children: items.map(
    (item) => item === "separator" ? /* @__PURE__ */ a3("div", { class: "fnc-ctx-sep", role: "separator" }) : /* @__PURE__ */ a3(
      "button",
      {
        class: `fnc-menu-item${item.checked !== void 0 ? " fnc-menu-check" : ""}`,
        role: item.checked !== void 0 ? "menuitemcheckbox" : "menuitem",
        "aria-checked": item.checked,
        disabled: item.disabled,
        onClick: () => {
          setTarget(null);
          item.onSelect();
        },
        children: [
          item.icon ? /* @__PURE__ */ a3(MenuIcon, { name: item.icon }) : /* @__PURE__ */ a3("span", { class: "fnc-menu-icon" }),
          /* @__PURE__ */ a3("span", { class: "fnc-menu-label", children: item.label }),
          item.shortcut && /* @__PURE__ */ a3("kbd", { children: item.shortcut }),
          item.checked && /* @__PURE__ */ a3("span", { class: "fnc-menu-check-mark", children: /* @__PURE__ */ a3(CheckIcon, {}) })
        ]
      }
    )
  ) });
}

// src/components/price-axis-plus.tsx
import { formatPrice as formatPrice2 } from "./core.js";
function PriceAxisPlus({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const [at, setAt] = s2(null);
  const [open, setOpen] = s2(false);
  const held = _2(false);
  const ref = _2(null);
  y2(
    () => ctx.chart.on("crosshairMove", (info) => {
      if (held.current) return;
      setAt(info && (info.source === "mouse" || info.source === "touch") && info.pane === "main" && info.y >= 0 ? { y: info.y, price: info.value, touch: info.source === "touch" } : null);
    }),
    [ctx.chart]
  );
  y2(() => {
    if (!open) return;
    const close = () => {
      setOpen(false);
      held.current = false;
    };
    const onDown = (e3) => !ref.current?.contains(e3.target) && close();
    const onKey = (e3) => e3.key === "Escape" && close();
    document.addEventListener("pointerdown", onDown, true);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown, true);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const { plotWidth, panesHeight } = s3.layout;
  if (!ctx.priceAxisActions || !at || plotWidth <= 0 || at.y > panesHeight || s3.replay.active) return null;
  const precision = s3.symbol?.pricePrecision ?? 2;
  const price = Number(at.price.toFixed(precision));
  const items = open ? [
    ...ctx.priceAxisActions({ price, chart: ctx.chart }),
    {
      label: t3.horizontalAt.replace("{price}", formatPrice2(price, precision)),
      icon: "line",
      onSelect: () => {
        const time = ctx.chart.bars[ctx.chart.bars.length - 1]?.time ?? Date.now();
        ctx.chart.addDrawing({ type: "horizontal", points: [{ time, price }] });
      }
    }
  ] : [];
  return /* @__PURE__ */ a3(
    "div",
    {
      class: `fnc-axis-plus${at.touch ? " is-touch" : ""}`,
      ref,
      style: { left: `${plotWidth - 24}px`, top: `${Math.round(at.y) - 10}px` },
      onPointerEnter: () => held.current = true,
      onPointerLeave: () => !open && (held.current = false),
      children: [
        /* @__PURE__ */ a3("button", { class: "fnc-axis-plus-btn", "data-tip": t3.atThisPrice, "aria-label": t3.atThisPrice, "aria-expanded": open, onClick: () => setOpen(!open), children: /* @__PURE__ */ a3(SmallPlusIcon, {}) }),
        open && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-axis-plus-menu", role: "menu", children: items.map(
          (item) => item === "separator" ? /* @__PURE__ */ a3("div", { class: "fnc-ctx-sep", role: "separator" }) : /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-menu-item",
              role: "menuitem",
              disabled: "disabled" in item ? item.disabled : false,
              onClick: () => {
                setOpen(false);
                held.current = false;
                setAt(null);
                item.onSelect();
              },
              children: [
                item.icon && /* @__PURE__ */ a3(MenuIcon, { name: item.icon }),
                /* @__PURE__ */ a3("span", { children: item.label })
              ]
            }
          )
        ) })
      ]
    }
  );
}

// src/components/overlay.tsx
var ZOOM_STEP = 1.25;
var CONTROL_OFFSET = 52;
var NAV_NEAR = 100;
var dirClass = (v3) => v3 > 0 ? "fnc-up" : v3 < 0 ? "fnc-down" : "fnc-flat";
function IndicatorControls({ ctx, id, controls }) {
  const set = (key, value) => ctx.chart.setIndicatorControl(id, key, value);
  const keep = (e3) => e3.stopPropagation();
  return /* @__PURE__ */ a3("span", { class: "fnc-ind-controls", onClick: keep, onPointerDown: keep, onKeyDown: keep, children: controls.map((c3) => {
    if (c3.kind === "toggle")
      return /* @__PURE__ */ a3("button", { type: "button", class: "fnc-ind-toggle", "aria-pressed": c3.value === true, title: c3.label, onClick: () => set(c3.key, c3.value !== true), children: c3.label });
    if (c3.kind === "select")
      return /* @__PURE__ */ a3(
        "select",
        {
          class: "fnc-ind-select",
          "aria-label": c3.label,
          title: c3.label,
          value: String(c3.value),
          onChange: (e3) => {
            const raw = e3.currentTarget.value;
            const option = c3.options?.find((o4) => String(o4.value) === raw);
            if (option) set(c3.key, option.value);
          },
          children: (c3.options ?? []).map((o4) => /* @__PURE__ */ a3("option", { value: String(o4.value), children: o4.label }))
        }
      );
    const n2 = Number(c3.value);
    const step2 = c3.step && c3.step > 0 ? c3.step : 1;
    const decimals = Math.max(0, (String(step2).split(".")[1] ?? "").length);
    const bound = (v3) => Math.min(c3.max ?? Infinity, Math.max(c3.min ?? -Infinity, Number(v3.toFixed(decimals))));
    return /* @__PURE__ */ a3("span", { class: "fnc-ind-step", title: c3.label, children: [
      /* @__PURE__ */ a3("button", { type: "button", "aria-label": `${c3.label} \u2212`, disabled: c3.min !== void 0 && n2 <= c3.min, onClick: () => set(c3.key, bound(n2 - step2)), children: "\u2212" }),
      /* @__PURE__ */ a3("b", { children: Number.isFinite(n2) ? n2.toFixed(decimals) : "\u2014" }),
      /* @__PURE__ */ a3("button", { type: "button", "aria-label": `${c3.label} +`, disabled: c3.max !== void 0 && n2 >= c3.max, onClick: () => set(c3.key, bound(n2 + step2)), children: "+" })
    ] });
  }) });
}
function useRowTouch(onLong) {
  const [shown, setShown] = s2(false);
  const row2 = _2(null);
  const press = _2({ x: 0, y: 0, timer: null, long: false, touch: false });
  const stop = () => {
    if (press.current.timer) clearTimeout(press.current.timer);
    press.current.timer = null;
  };
  y2(() => {
    if (!shown) return;
    const away = (e3) => !row2.current?.contains(e3.target) && setShown(false);
    document.addEventListener("pointerdown", away, true);
    return () => document.removeEventListener("pointerdown", away, true);
  }, [shown]);
  y2(() => stop, []);
  return {
    shown,
    props: {
      ref: row2,
      onPointerDown: (e3) => {
        const p3 = press.current;
        p3.touch = e3.pointerType !== "mouse" && typeof matchMedia === "function" && matchMedia("(hover: none)").matches;
        p3.long = false;
        stop();
        if (!p3.touch || !onLong || e3.target.closest(".fnc-ind-actions, .fnc-ind-eye, .fnc-ind-controls")) return;
        p3.x = e3.clientX;
        p3.y = e3.clientY;
        p3.timer = setTimeout(() => {
          p3.timer = null;
          p3.long = true;
          setShown(false);
          onLong();
        }, 450);
      },
      onPointerMove: (e3) => {
        const p3 = press.current;
        if (p3.timer && Math.hypot(e3.clientX - p3.x, e3.clientY - p3.y) > 8) stop();
      },
      onPointerUp: stop,
      onPointerCancel: stop,
      onContextMenu: (e3) => press.current.touch && e3.preventDefault()
    },
    /** Handles a click: true when the finger already did (long press, or a tap that shows / hides). */
    tap: (e3) => {
      const p3 = press.current;
      if (!p3.touch) return false;
      if (p3.long) {
        p3.long = false;
        return true;
      }
      if (e3.target.closest(".fnc-ind-actions, .fnc-ind-eye, .fnc-ind-controls")) return false;
      setShown((v3) => !v3);
      return true;
    }
  };
}
function IndicatorItem({ ctx, item, values = true, selected = false }) {
  const t3 = stringsOf(ctx.store.get());
  const settings = () => ctx.store.set({ dialog: { kind: "indicatorSettings", id: item.id } });
  const touch = useRowTouch(settings);
  return /* @__PURE__ */ a3(
    "div",
    {
      ...touch.props,
      class: `${item.visible && !item.offInterval ? "fnc-ind" : "fnc-ind fnc-ind-hidden"}${touch.shown ? " is-touched" : ""}${selected ? " is-selected" : ""}`,
      role: "button",
      tabIndex: 0,
      "aria-label": `${item.title} ${t3.indicatorSettings}`,
      onClick: (e3) => {
        if (touch.tap(e3)) return;
        if (e3.target.closest(".fnc-ind-actions")) return;
        settings();
      },
      onKeyDown: (e3) => e3.key === "Enter" && ctx.store.set({ dialog: { kind: "indicatorSettings", id: item.id } }),
      children: [
        /* @__PURE__ */ a3(
          "button",
          {
            class: "fnc-ind-btn fnc-ind-eye",
            "data-tip": item.visible ? t3.hide : t3.show,
            "aria-label": `${item.title} ${item.visible ? t3.hide : t3.show}`,
            "aria-pressed": !item.visible,
            onClick: (e3) => {
              e3.stopPropagation();
              ctx.chart.setIndicatorVisible(item.id, !item.visible);
            },
            children: item.visible ? /* @__PURE__ */ a3(EyeIcon, {}) : /* @__PURE__ */ a3(EyeOffIcon, {})
          }
        ),
        /* @__PURE__ */ a3("span", { class: "fnc-ind-title", children: item.title }),
        item.controls && item.visible && /* @__PURE__ */ a3(IndicatorControls, { ctx, id: item.id, controls: item.controls }),
        values && item.visible && item.values.map((v3) => /* @__PURE__ */ a3("b", { style: { color: v3.color }, "data-tip": v3.label, children: v3.value })),
        /* @__PURE__ */ a3("span", { class: "fnc-ind-actions", children: [
          ctx.chart.canMoveIndicator(item.id, -1) && /* @__PURE__ */ a3("button", { class: "fnc-ind-btn", "data-tip": t3.moveIndicatorUp, "aria-label": `${item.title} ${t3.moveIndicatorUp}`, onClick: (e3) => {
            e3.stopPropagation();
            ctx.chart.moveIndicator(item.id, -1);
          }, children: /* @__PURE__ */ a3(ChevronUpIcon, {}) }),
          ctx.chart.canMoveIndicator(item.id, 1) && /* @__PURE__ */ a3("button", { class: "fnc-ind-btn", "data-tip": t3.moveIndicatorDown, "aria-label": `${item.title} ${t3.moveIndicatorDown}`, onClick: (e3) => {
            e3.stopPropagation();
            ctx.chart.moveIndicator(item.id, 1);
          }, children: /* @__PURE__ */ a3(ChevronDownIcon, {}) }),
          !item.parent && /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-ind-btn",
              "data-tip": item.placement === "main" ? t3.moveToPane : t3.moveToChart,
              "aria-label": `${item.title} ${item.placement === "main" ? t3.moveToPane : t3.moveToChart}`,
              onClick: (e3) => {
                e3.stopPropagation();
                ctx.chart.setIndicatorPlacement(item.id, item.placement === "main" ? "pane" : "main");
              },
              children: item.placement === "main" ? /* @__PURE__ */ a3(ToPaneIcon, {}) : /* @__PURE__ */ a3(ToChartIcon, {})
            }
          ),
          item.hostable && ctx.chart.indicatorsOnIndicator().length > 0 && /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-ind-btn",
              "data-tip": t3.addIndicatorOn,
              "aria-label": `${item.title} ${t3.addIndicatorOn}`,
              onClick: (e3) => {
                e3.stopPropagation();
                ctx.store.set({ dialog: { kind: "indicators", on: item.id } });
              },
              children: /* @__PURE__ */ a3(SmallPlusIcon, {})
            }
          ),
          /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-ind-btn",
              "data-tip": t3.indicatorSettings,
              "aria-label": `${item.title} ${t3.indicatorSettings}`,
              onClick: () => ctx.store.set({ dialog: { kind: "indicatorSettings", id: item.id } }),
              children: /* @__PURE__ */ a3(GearIcon, {})
            }
          ),
          /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-ind-btn",
              "data-tip": t3.removeIndicator,
              "aria-label": `${item.title} ${t3.removeIndicator}`,
              onClick: () => ctx.chart.removeIndicator(item.id),
              children: /* @__PURE__ */ a3(SmallCloseIcon, {})
            }
          )
        ] })
      ]
    }
  );
}
function AppItem({ ctx, item }) {
  const t3 = stringsOf(ctx.store.get());
  const touch = useRowTouch(item.onSettings ? () => item.onSettings?.() : void 0);
  return /* @__PURE__ */ a3("div", { ...touch.props, class: `${item.visible ? "fnc-ind" : "fnc-ind fnc-ind-hidden"}${touch.shown ? " is-touched" : ""}`, onClick: (e3) => touch.tap(e3), children: [
    item.onToggle && /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-ind-btn fnc-ind-eye",
        "data-tip": item.visible ? t3.hide : t3.show,
        "aria-label": `${item.name} ${item.visible ? t3.hide : t3.show}`,
        "aria-pressed": !item.visible,
        onClick: () => ctx.chart.setLegendItemVisible(item.id, !item.visible),
        children: item.visible ? /* @__PURE__ */ a3(EyeIcon, {}) : /* @__PURE__ */ a3(EyeOffIcon, {})
      }
    ),
    /* @__PURE__ */ a3("span", { class: "fnc-ind-title", children: item.name }),
    /* @__PURE__ */ a3("span", { class: "fnc-ind-actions", children: [
      item.onSettings && /* @__PURE__ */ a3("button", { class: "fnc-ind-btn", "data-tip": t3.indicatorSettings, "aria-label": `${item.name} ${t3.indicatorSettings}`, onClick: () => item.onSettings?.(), children: /* @__PURE__ */ a3(GearIcon, {}) }),
      item.onRemove && /* @__PURE__ */ a3("button", { class: "fnc-ind-btn", "data-tip": t3.removeIndicator, "aria-label": `${item.name} ${t3.removeIndicator}`, onClick: () => item.onRemove?.(), children: /* @__PURE__ */ a3(SmallCloseIcon, {}) })
    ] })
  ] });
}
function VolumeItem({ ctx, value, averages, locale }) {
  const t3 = stringsOf(ctx.store.get());
  const open = () => ctx.store.set({ dialog: { kind: "volumeSettings" } });
  const touch = useRowTouch(open);
  return /* @__PURE__ */ a3(
    "div",
    {
      ...touch.props,
      class: `fnc-ind fnc-volume-item${touch.shown ? " is-touched" : ""}`,
      role: "button",
      tabIndex: 0,
      "aria-label": t3.volumeSettings,
      onClick: (e3) => !touch.tap(e3) && !e3.target.closest(".fnc-ind-actions") && open(),
      onKeyDown: (e3) => e3.key === "Enter" && open(),
      children: [
        /* @__PURE__ */ a3("span", { class: "fnc-ind-title", children: t3.settingVolume }),
        value !== null && /* @__PURE__ */ a3("b", { class: "fnc-flat", children: value }),
        averages.map((a4) => /* @__PURE__ */ a3("span", { class: "fnc-volume-ma", children: [
          "MA",
          a4.period,
          " ",
          /* @__PURE__ */ a3("b", { style: { color: a4.color }, children: a4.value === null ? "\u2014" : formatCompact(a4.value, locale) })
        ] })),
        /* @__PURE__ */ a3("span", { class: "fnc-ind-actions", children: [
          ctx.chart.canMoveIndicator("volume", -1) && /* @__PURE__ */ a3("button", { class: "fnc-ind-btn", "data-tip": t3.moveIndicatorUp, "aria-label": `${t3.settingVolume} ${t3.moveIndicatorUp}`, onClick: () => ctx.chart.moveIndicator("volume", -1), children: /* @__PURE__ */ a3(ChevronUpIcon, {}) }),
          ctx.chart.canMoveIndicator("volume", 1) && /* @__PURE__ */ a3("button", { class: "fnc-ind-btn", "data-tip": t3.moveIndicatorDown, "aria-label": `${t3.settingVolume} ${t3.moveIndicatorDown}`, onClick: () => ctx.chart.moveIndicator("volume", 1), children: /* @__PURE__ */ a3(ChevronDownIcon, {}) }),
          /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-ind-btn",
              "data-tip": t3.volumeSettings,
              "aria-label": t3.volumeSettings,
              onClick: () => ctx.store.set({ dialog: { kind: "volumeSettings" } }),
              children: /* @__PURE__ */ a3(GearIcon, {})
            }
          ),
          /* @__PURE__ */ a3("button", { class: "fnc-ind-btn", "data-tip": t3.hideVolume, "aria-label": t3.hideVolume, onClick: () => ctx.chart.setVolumeVisible(false), children: /* @__PURE__ */ a3(SmallCloseIcon, {}) })
        ] })
      ]
    }
  );
}
function Legend({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const [hover, setHover] = s2(null);
  const [, refresh] = p2((n2) => n2 + 1, 0);
  const [collapsed, setCollapsed] = s2(false);
  y2(() => {
    const offs = [
      ctx.chart.on(
        "crosshairMove",
        (info) => setHover(info ? { bar: info.bar, prev: ctx.chart.bars[info.index - 1], index: info.index } : null)
      ),
      ctx.chart.on("dataChange", () => refresh(void 0)),
      // 차트 설정 › 시·고·저·종 값.
      ctx.chart.on("settingsChange", () => refresh(void 0)),
      // Compare values are % from the first visible bar, so they change while scrolling.
      ctx.chart.on("visibleRangeChange", () => ctx.store.get().compares.length > 0 && refresh(void 0))
    ];
    return () => offs.forEach((off) => off());
  }, [ctx.chart]);
  const ref = _2(null);
  const chosen = ctx.chart.settings.ohlcValues;
  const mode = chosen === "auto" || !chosen ? ctx.legendValues : chosen;
  const modeRef = _2(mode);
  modeRef.current = mode;
  const tracking = _2(false);
  tracking.current = mode === "crosshair" && !!hover;
  const hovering = _2(false);
  hovering.current = !!hover;
  const measure = _2(() => {
  });
  const kept = _2({ key: "", px: 0 });
  y2(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      if (tracking.current || hovering.current) return;
      const floating = modeRef.current === "crosshair" ? el.querySelector(".fnc-legend-values") : null;
      const px = el.offsetTop + el.offsetHeight - (floating ? floating.offsetHeight + 2 : 0) + 4;
      const { symbol, resolution } = ctx.store.get();
      const key = `${symbol?.symbol ?? ""}|${resolution}|${el.offsetWidth}|${el.getElementsByTagName("*").length}`;
      kept.current = key === kept.current.key ? { key, px: Math.max(kept.current.px, px) } : { key, px };
      ctx.chart.setTopInset(kept.current.px);
    };
    measure.current = update;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ctx.chart]);
  y2(() => {
    if (!hover) measure.current();
  }, [!!hover]);
  if (!s3.symbol) return /* @__PURE__ */ a3("div", { class: "fnc-legend", ref });
  const bars = ctx.chart.bars;
  const bar = hover?.bar ?? bars[bars.length - 1];
  const prev = hover ? hover.prev : bars[bars.length - 2];
  const fmt = (p3) => formatPrice3(p3, s3.symbol.pricePrecision);
  let values = null;
  if (bar && mode !== "off" && (mode === "always" || hover)) {
    const cls = dirClass(bar.close - bar.open);
    const change = prev ? bar.close - prev.close : 0;
    const pct = prev && prev.close ? change / Math.abs(prev.close) * 100 : 0;
    const sign = change > 0 ? "+" : "";
    values = /* @__PURE__ */ a3("div", { class: mode === "crosshair" ? "fnc-legend-values fnc-legend-values-float" : "fnc-legend-values", children: [
      /* @__PURE__ */ a3("span", { children: [
        t3.open,
        " ",
        /* @__PURE__ */ a3("b", { class: cls, children: fmt(bar.open) })
      ] }),
      /* @__PURE__ */ a3("span", { children: [
        t3.high,
        " ",
        /* @__PURE__ */ a3("b", { class: cls, children: fmt(bar.high) })
      ] }),
      /* @__PURE__ */ a3("span", { children: [
        t3.low,
        " ",
        /* @__PURE__ */ a3("b", { class: cls, children: fmt(bar.low) })
      ] }),
      /* @__PURE__ */ a3("span", { children: [
        t3.close_,
        " ",
        /* @__PURE__ */ a3("b", { class: cls, children: fmt(bar.close) })
      ] }),
      /* @__PURE__ */ a3("b", { class: dirClass(change), children: [
        sign,
        fmt(change),
        " (",
        sign,
        pct.toFixed(2),
        "%)"
      ] }),
      bar.volume !== void 0 && /* @__PURE__ */ a3("span", { children: [
        t3.volume,
        " ",
        /* @__PURE__ */ a3("b", { class: "fnc-flat", children: formatCompact(bar.volume, s3.locale) })
      ] })
    ] });
  }
  const items = s3.indicators.length ? ctx.chart.indicatorLegend(hover?.index) : [];
  const showValues = mode !== "crosshair" || !!hover;
  const overlayItems = items.filter((i3) => i3.overlay);
  const paneLegends = s3.layout.panes.filter((p3) => p3.kind === "indicator").map((pane) => ({ pane, item: items.find((i3) => i3.id === pane.id), kids: items.filter((i3) => i3.parent === pane.id) }));
  const volumePane = s3.layout.panes.find((p3) => p3.kind === "volume");
  const big = ctx.chart.maximizedPane !== null;
  return /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3("div", { class: tracking.current ? "fnc-legend is-tracking" : "fnc-legend", ref, style: { display: big ? "none" : "" }, children: [
      /* @__PURE__ */ a3("div", { class: "fnc-legend-title", children: [
        ctx.showLogo && /* @__PURE__ */ a3(SymbolAvatar, { info: s3.symbol, size: 18 }),
        /* @__PURE__ */ a3("b", { children: s3.symbol.name }),
        /* @__PURE__ */ a3("span", { children: "\xB7" }),
        /* @__PURE__ */ a3("span", { children: resolutionLabel(s3.resolution, s3.locale) }),
        /* @__PURE__ */ a3("span", { children: "\xB7" }),
        /* @__PURE__ */ a3("span", { children: s3.symbol.exchange }),
        !!s3.symbol.delayMinutes && /* @__PURE__ */ a3("span", { class: "fnc-legend-delay", children: delayLabel(s3.symbol.delayMinutes, s3.locale) }),
        s3.loading && /* @__PURE__ */ a3("span", { class: "fnc-spinner", role: "status" })
      ] }),
      values,
      s3.compares.length > 0 && ctx.chart.compareLegend(hover?.index).map((c3) => /* @__PURE__ */ a3("div", { class: "fnc-cmp", children: [
        /* @__PURE__ */ a3("i", { class: "fnc-cmp-dot", style: { background: c3.color } }),
        /* @__PURE__ */ a3("span", { class: "fnc-cmp-name", children: c3.name }),
        /* @__PURE__ */ a3("b", { children: c3.value }),
        /* @__PURE__ */ a3(
          "button",
          {
            class: "fnc-ind-btn",
            "data-tip": t3.removeCompare,
            "aria-label": `${c3.name} ${t3.removeCompare}`,
            onClick: () => ctx.chart.removeCompare(c3.symbol),
            children: /* @__PURE__ */ a3(SmallCloseIcon, {})
          }
        )
      ] })),
      overlayItems.filter((item) => !collapsed || item.id === s3.selectedIndicator).map((item) => /* @__PURE__ */ a3(IndicatorItem, { ctx, item, values: showValues, selected: item.id === s3.selectedIndicator })),
      !collapsed && s3.legendItems.map((item) => /* @__PURE__ */ a3(AppItem, { ctx, item })),
      overlayItems.length + s3.legendItems.length > 0 && (collapsed ? /* @__PURE__ */ a3("button", { class: "fnc-ind-handle", "aria-expanded": "false", "aria-label": t3.expand, "data-tip": t3.expand, onClick: () => setCollapsed(false), children: /* @__PURE__ */ a3("span", {}) }) : /* @__PURE__ */ a3("button", { class: "fnc-ind-collapse", "aria-expanded": "true", "aria-label": t3.collapse, "data-tip": t3.collapse, onClick: () => setCollapsed(true), children: /* @__PURE__ */ a3(ChevronUpIcon, {}) }))
    ] }),
    volumePane && /* @__PURE__ */ a3("div", { class: "fnc-legend fnc-pane-legend", style: { top: `${volumePane.top + 4}px` }, children: /* @__PURE__ */ a3(VolumeItem, { ctx, value: bar?.volume !== void 0 ? formatCompact(bar.volume, s3.locale) : null, averages: ctx.chart.volumeAverages(hover?.index), locale: s3.locale }) }),
    paneLegends.map(
      ({ pane, item, kids }) => item && /* @__PURE__ */ a3("div", { class: tracking.current ? "fnc-legend fnc-pane-legend is-tracking" : "fnc-legend fnc-pane-legend", style: { top: `${pane.top + 4}px` }, children: [
        /* @__PURE__ */ a3(IndicatorItem, { ctx, item, values: showValues, selected: item.id === s3.selectedIndicator }),
        kids.map((kid) => /* @__PURE__ */ a3(IndicatorItem, { ctx, item: kid, values: showValues, selected: kid.id === s3.selectedIndicator }))
      ] })
    )
  ] });
}
function NavControls({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const [showButtons, setShowButtons] = s2(ctx.chart.settings.navigationButtons);
  const [locked, setLocked] = s2(ctx.chart.settings.lockView);
  y2(
    () => ctx.chart.on("settingsChange", (settings) => {
      setShowButtons(settings.navigationButtons);
      setLocked(settings.lockView);
    }),
    [ctx.chart]
  );
  const nav = _2(null);
  const [near, setNear] = s2(false);
  const { plotWidth, panesHeight } = s3.layout;
  const shown = (showButtons || locked) && !(s3.replay.active || s3.replay.selecting);
  y2(() => {
    const overlay = nav.current?.closest(".fnc-overlay");
    const host = overlay?.parentElement;
    if (!shown || !overlay || !host) return;
    const move = (e3) => {
      if (e3.pointerType !== "mouse") return;
      const r3 = overlay.getBoundingClientRect();
      const x3 = e3.clientX - r3.left;
      const y3 = e3.clientY - r3.top;
      setNear(x3 >= 0 && x3 <= plotWidth && y3 >= panesHeight - NAV_NEAR && y3 <= panesHeight + 30);
    };
    const leave = () => setNear(false);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [shown, plotWidth, panesHeight]);
  if (plotWidth <= 0) return null;
  const top = panesHeight - CONTROL_OFFSET;
  const page = () => Math.max(1, Math.round(plotWidth / ctx.chart.timeScale.barSpacing / 3));
  const button = (label, onClick, icon) => /* @__PURE__ */ a3("button", { class: "fnc-btn", "data-tip": label, "aria-label": label, onClick, children: icon });
  return /* @__PURE__ */ a3($, { children: [
    shown && /* @__PURE__ */ a3("div", { ref: nav, class: `fnc-nav${locked ? " fnc-nav-locked" : ""}${near ? " is-near" : ""}`, style: { left: `${plotWidth / 2}px`, top: `${top}px` }, children: [
      !locked && button(t3.zoomOut, () => ctx.chart.zoom(1 / ZOOM_STEP), /* @__PURE__ */ a3(MinusIcon, {})),
      !locked && button(t3.zoomIn, () => ctx.chart.zoom(ZOOM_STEP), /* @__PURE__ */ a3(PlusIcon, {})),
      !locked && button(t3.scrollBack, () => ctx.chart.scrollBars(-page()), /* @__PURE__ */ a3(ChevronLeftIcon, {})),
      !locked && button(t3.scrollForward, () => ctx.chart.scrollBars(page()), /* @__PURE__ */ a3(ChevronRightIcon, {})),
      !locked && button(t3.resetView, () => ctx.chart.resetView(), /* @__PURE__ */ a3(ResetIcon, {})),
      /* @__PURE__ */ a3(
        "button",
        {
          class: locked ? "fnc-btn fnc-btn-on" : "fnc-btn",
          "data-tip": locked ? t3.unlockView : t3.lockView,
          "aria-label": locked ? t3.unlockView : t3.lockView,
          "aria-pressed": locked,
          onClick: () => ctx.chart.setSettings({ lockView: !locked }),
          children: /* @__PURE__ */ a3(LockIcon, { open: !locked })
        }
      ),
      !locked && /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("div", { class: "fnc-sep" }),
        button(t3.hideNavButtons, () => ctx.chart.setSettings({ navigationButtons: false }), /* @__PURE__ */ a3(SmallCloseIcon, {}))
      ] })
    ] }),
    !s3.atRealtime && /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-realtime",
        style: { left: `${plotWidth - 44}px`, top: `${top}px` },
        "data-tip": t3.toRealtime,
        "aria-label": t3.toRealtime,
        onClick: () => ctx.chart.scrollToRealtime(),
        children: /* @__PURE__ */ a3(ToRealtimeIcon, {})
      }
    )
  ] });
}
var ATTRIBUTION_URL = "https://charts.funnest.xyz/?utm_source=chart&utm_medium=attribution";
function Attribution({ ctx }) {
  const s3 = useStore(ctx.store);
  const { panesHeight, plotWidth } = s3.layout;
  if (!ctx.attribution || plotWidth <= 0) return null;
  const label = s3.locale === "ko" ? "Funnest \uCC28\uD2B8" : "Charts by Funnest";
  return /* @__PURE__ */ a3(
    "a",
    {
      class: "fnc-attribution",
      href: ATTRIBUTION_URL,
      target: "_blank",
      rel: "noopener",
      "data-tip": label,
      "aria-label": label,
      style: { top: `${panesHeight - 36}px` },
      children: [
        /* @__PURE__ */ a3(FunnestMark, {}),
        /* @__PURE__ */ a3("span", { children: "funnest" })
      ]
    }
  );
}
function PaneTools({ ctx }) {
  return ctx.multi ? /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3(PaneMove, { ctx, multi: ctx.multi }),
    /* @__PURE__ */ a3(PaneMaximize, { ctx, multi: ctx.multi })
  ] }) : null;
}
function PaneMove({ ctx, multi }) {
  const s3 = useStore(ctx.store);
  const m3 = useStore(multi.store);
  if (s3.layout.plotWidth <= 0 || m3.narrow || m3.maximized !== null || paneCount(LAYOUTS[m3.layout]) < 2) return null;
  const label = stringsOf(s3).movePane;
  return /* @__PURE__ */ a3(
    "button",
    {
      class: "fnc-btn fnc-pane-max fnc-pane-move",
      style: { left: `${s3.layout.plotWidth - 66}px` },
      "data-tip": label,
      "aria-label": label,
      onPointerDown: (e3) => multi.dragPane(e3, e3.currentTarget),
      children: /* @__PURE__ */ a3(MovePaneIcon, {})
    }
  );
}
function PaneMaximize({ ctx, multi }) {
  const s3 = useStore(ctx.store);
  const m3 = useStore(multi.store);
  if (s3.layout.plotWidth <= 0 || m3.narrow && paneCount(LAYOUTS[m3.layout]) > 2 || m3.layout === "1" && m3.maximized === null) return null;
  const t3 = stringsOf(s3);
  const maximized = m3.maximized !== null;
  const label = maximized ? t3.restorePane : t3.maximizePane;
  return /* @__PURE__ */ a3(
    "button",
    {
      class: "fnc-btn fnc-pane-max",
      style: { left: `${s3.layout.plotWidth - 36}px` },
      "data-tip": `${label} (Alt+Enter)`,
      "aria-label": label,
      "aria-pressed": maximized,
      onClick: () => {
        const index = multi.store.get().active;
        multi.toggleMaximize(index);
      },
      children: maximized ? /* @__PURE__ */ a3(RestoreIcon, {}) : /* @__PURE__ */ a3(MaximizeIcon, {})
    }
  );
}
var REPLAY_SPEEDS = [
  { label: "1x", interval: 1e3 },
  { label: "3x", interval: 333 },
  { label: "10x", interval: 100 }
];
function ReplayBar({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const r3 = s3.replay;
  const { plotWidth, panesHeight } = s3.layout;
  if (plotWidth <= 0 || !r3.active && !r3.selecting) return null;
  const style = { left: `${plotWidth / 2}px`, top: `${panesHeight - CONTROL_OFFSET}px` };
  const pickDate = () => ctx.store.set({ dialog: { kind: "goToDate", replay: true } });
  const pickRandom = () => void ctx.chart.startReplayRandom();
  if (!r3.active) {
    return /* @__PURE__ */ a3("div", { class: "fnc-replay fnc-replay-hint", style, role: "status", children: [
      /* @__PURE__ */ a3(ReplayIcon, {}),
      /* @__PURE__ */ a3("span", { children: t3.replayPick }),
      /* @__PURE__ */ a3("button", { class: "fnc-btn fnc-replay-word", "data-tip": t3.replayDate, onClick: pickDate, children: [
        /* @__PURE__ */ a3(CalendarIcon, {}),
        /* @__PURE__ */ a3("span", { children: t3.replayDate })
      ] }),
      /* @__PURE__ */ a3("button", { class: "fnc-btn fnc-replay-word", "data-tip": t3.replayRandom, onClick: pickRandom, children: [
        /* @__PURE__ */ a3(DiceIcon, {}),
        /* @__PURE__ */ a3("span", { children: t3.replayRandom })
      ] }),
      /* @__PURE__ */ a3("button", { class: "fnc-ind-btn", "aria-label": t3.cancel, "data-tip": `${t3.cancel} (Esc)`, onClick: () => ctx.chart.setReplaySelecting(false), children: /* @__PURE__ */ a3(SmallCloseIcon, {}) })
    ] });
  }
  const done = r3.remaining === 0;
  const button = (label, onClick, icon, disabled = false, shortcut = "") => /* @__PURE__ */ a3("button", { class: "fnc-btn", "data-tip": shortcut ? `${label} (${shortcut})` : label, "aria-label": label, disabled, onClick, children: icon });
  return /* @__PURE__ */ a3("div", { class: "fnc-replay", style, role: "toolbar", "aria-label": t3.replay, children: [
    r3.playing ? button(t3.replayPause, () => ctx.chart.replayPause(), /* @__PURE__ */ a3(PauseIcon, {}), false, t3.replayShortcutPlay) : button(t3.replayPlay, () => ctx.chart.replayPlay(), /* @__PURE__ */ a3(PlayIcon, {}), done, t3.replayShortcutPlay),
    button(t3.replayStep, () => ctx.chart.replayStep(), /* @__PURE__ */ a3(StepIcon, {}), done, t3.replayShortcutStep),
    /* @__PURE__ */ a3("div", { class: "fnc-seg fnc-seg-sm", role: "radiogroup", "aria-label": t3.replaySpeed, children: REPLAY_SPEEDS.map((speed) => /* @__PURE__ */ a3(
      "button",
      {
        type: "button",
        role: "radio",
        "aria-checked": r3.interval === speed.interval,
        onClick: () => ctx.chart.setReplayInterval(speed.interval),
        children: speed.label
      }
    )) }),
    done && /* @__PURE__ */ a3("span", { class: "fnc-replay-note", children: t3.replayDone }),
    /* @__PURE__ */ a3("div", { class: "fnc-sep" }),
    button(t3.replayRestart, () => ctx.chart.setReplaySelecting(true), /* @__PURE__ */ a3(ReplayIcon, {})),
    button(t3.replayDate, pickDate, /* @__PURE__ */ a3(CalendarIcon, {})),
    button(t3.replayRandom, pickRandom, /* @__PURE__ */ a3(DiceIcon, {})),
    button(t3.replayExit, () => ctx.chart.stopReplay(), /* @__PURE__ */ a3(SmallCloseIcon, {}))
  ] });
}
var TEXT_MAX = 200;
function TextEditor({ ctx }) {
  const t3 = stringsOf(useStore(ctx.store));
  const [edit, setEdit] = s2(null);
  const ref = _2(null);
  y2(() => {
    let pressed = false;
    let pending = null;
    const down = () => pressed = true;
    const up = () => {
      pressed = false;
      const open = pending;
      pending = null;
      if (open) setTimeout(open, 0);
    };
    window.addEventListener("pointerdown", down, true);
    window.addEventListener("pointerup", up, true);
    window.addEventListener("pointercancel", up, true);
    const off = ctx.chart.on("drawingTextEdit", ({ id, x: x3, y: y3, field }) => {
      const open = () => {
        const d3 = ctx.chart.getDrawings().find((x4) => x4.id === id);
        if (d3) setEdit({ id, x: x3, y: y3, field, before: d3.style?.text ?? "" });
      };
      if (pressed) pending = open;
      else open();
    });
    return () => {
      off();
      window.removeEventListener("pointerdown", down, true);
      window.removeEventListener("pointerup", up, true);
      window.removeEventListener("pointercancel", up, true);
    };
  }, [ctx.chart]);
  d2(() => {
    const el = ref.current;
    if (!el || !edit) return;
    el.value = edit.before;
    el.focus();
    el.select();
    fit(el);
  }, [edit]);
  if (!edit) return null;
  const write = (text) => {
    const d3 = ctx.chart.getDrawings().find((x3) => x3.id === edit.id);
    if (d3) ctx.chart.updateDrawing(edit.id, { style: { ...d3.style, text } });
  };
  const close = (keep) => {
    if (!keep) write(edit.before);
    setEdit(null);
  };
  const plot = ctx.chart.layout.plotWidth;
  const f4 = edit.field;
  const width = f4 ? Math.max(160, Math.min(f4.width, plot - 8)) : 220;
  const left = Math.max(4, Math.min(f4 ? f4.x : edit.x - 8, plot - width - 4));
  const top = Math.max(4, f4 ? f4.y : edit.y - 18);
  return /* @__PURE__ */ a3("div", { class: "fnc-text-edit", style: { left: `${left}px`, top: `${top}px`, width: `${width}px` }, children: [
    /* @__PURE__ */ a3(
      "textarea",
      {
        ref,
        rows: 1,
        maxLength: TEXT_MAX,
        "aria-label": t3.drawingText,
        placeholder: f4?.placeholder ?? t3.textPlaceholder,
        onInput: (e3) => {
          const el = e3.target;
          fit(el);
          write(el.value);
        },
        onKeyDown: (e3) => {
          e3.stopPropagation();
          if (e3.key === "Escape") {
            e3.preventDefault();
            close(false);
          } else if (e3.key === "Enter" && !e3.shiftKey && !e3.isComposing) {
            e3.preventDefault();
            close(true);
          }
        },
        onBlur: () => close(true),
        onPointerDown: (e3) => e3.stopPropagation()
      }
    ),
    /* @__PURE__ */ a3("small", { children: t3.textEditHint })
  ] });
}
function fit(el) {
  el.style.height = "auto";
  el.style.height = `${Math.min(el.scrollHeight, 5 * 20 + 8)}px`;
}
function Overlay({ ctx }) {
  return /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3(Attribution, { ctx }),
    /* @__PURE__ */ a3(Legend, { ctx }),
    /* @__PURE__ */ a3(NavControls, { ctx }),
    /* @__PURE__ */ a3(PriceAxisPlus, { ctx }),
    /* @__PURE__ */ a3(ReplayBar, { ctx }),
    /* @__PURE__ */ a3(SelectionBar, { ctx }),
    /* @__PURE__ */ a3(TextEditor, { ctx }),
    /* @__PURE__ */ a3(PaneTools, { ctx }),
    /* @__PURE__ */ a3(ContextMenu, { ctx })
  ] });
}

// src/pane.tsx
function createPane(shell, config) {
  const stage = div("fnc-stage");
  const chartHost = div("fnc-chart-host", stage);
  const overlayHost = div("fnc-overlay", stage);
  const chart = createChart(chartHost, {
    ...config.chartOptions,
    theme: shell.theme(),
    datafeed: config.datafeed,
    displayTimezone: config.displayTimezone
  });
  chart.setChartType(config.chartType);
  chart.setKeepDrawingTool(shell.sharedState().keepDrawing);
  chart.setCursorMode(shell.sharedState().cursorMode);
  chart.setMagnetMode(shell.sharedState().magnetMode);
  chart.setDrawingDefaults(shell.drawingDefaults());
  const canvasVars = (s3) => {
    const muted = s3.textColor && /^#[0-9a-f]{6}$/i.test(s3.textColor) ? `${s3.textColor}99` : null;
    const vars = [
      ["--fnc-bg", s3.background],
      ["--fnc-text", s3.textColor],
      ["--fnc-text-2", muted],
      ["--fnc-border", s3.gridColor],
      ["--fnc-surface", s3.gridColor],
      // Legend values and other up/down text match the candles.
      ["--fnc-up", s3.upColor],
      ["--fnc-down", s3.downColor]
    ];
    for (const [name, value] of vars) {
      if (value) stage.style.setProperty(name, value);
      else stage.style.removeProperty(name);
    }
    chart.refreshTheme();
  };
  canvasVars(chart.settings);
  chart.on("settingsChange", canvasVars);
  const store = new Store({
    locale: config.chartOptions.locale ?? browserLocale(),
    strings: config.strings,
    symbol: null,
    resolution: config.resolution,
    loading: false,
    layout: chart.layout,
    atRealtime: true,
    searchOpen: false,
    searchTarget: "symbol",
    canUndo: chart.canUndo,
    canRedo: chart.canRedo,
    compares: chart.getCompares(),
    legendItems: chart.legendItems,
    replay: chart.replay,
    chartType: config.chartType,
    drawingTool: null,
    selection: null,
    selectedIndicator: chart.selectedIndicator,
    drawingCount: 0,
    drawingsLocked: false,
    drawbarOpen: false,
    drawingsHidden: chart.drawingsHidden,
    indicators: chart.getIndicators(),
    dialog: null,
    ...shell.sharedState()
  });
  const syncRealtime = () => store.set({ atRealtime: chart.isAtRealtime() });
  const offs = [
    chart.on("symbolChange", (info) => store.set({ symbol: info, resolution: chart.currentResolution ?? store.get().resolution })),
    chart.on("loadingChange", (loading) => store.set({ loading })),
    chart.on("layoutChange", (layout) => store.set({ layout })),
    chart.on("visibleRangeChange", syncRealtime),
    chart.on("dataChange", syncRealtime),
    chart.on("drawingToolChange", (drawingTool) => store.set({ drawingTool })),
    chart.on("selectionChange", (selection) => store.set({ selection })),
    chart.on("indicatorSelect", (selectedIndicator) => store.set({ selectedIndicator })),
    // A double-click on an indicator's line opens its settings, as one on its legend row does.
    chart.on("indicatorDoubleClick", (id) => store.set({ dialog: { kind: "indicatorSettings", id } })),
    chart.on("drawingsChange", (drawings) => store.set({ drawingCount: drawings.length, drawingsLocked: drawings.length > 0 && drawings.every((d3) => d3.style?.locked) })),
    chart.on("indicatorsChange", (indicators) => store.set({ indicators })),
    chart.on("magnetModeChange", (magnetMode) => store.set({ magnet: magnetMode !== "off", magnetMode })),
    chart.on("drawingsHiddenChange", (drawingsHidden) => store.set({ drawingsHidden })),
    chart.on("cursorModeChange", (cursorMode) => store.set({ cursorMode })),
    // A color or style picked for a drawing: remembered for the tool, in every pane.
    chart.on("drawingDefaultsChange", (defaults) => shell.saveDrawingDefaults(defaults)),
    chart.on("chartTypeChange", (chartType) => store.set({ chartType })),
    chart.on("historyChange", ({ canUndo, canRedo }) => store.set({ canUndo, canRedo })),
    chart.on("comparesChange", (compares) => store.set({ compares })),
    chart.on("legendItemsChange", (legendItems) => store.set({ legendItems })),
    chart.on("replayChange", (replay) => store.set({ replay }))
  ];
  const load = (sym, res) => {
    store.set({ resolution: res });
    return chart.setSymbol(sym, res).catch((error) => {
      console.error("funnest-charts: failed to load", sym, res, error);
      store.set({ loading: false });
    });
  };
  const ctx = {
    root: shell.root,
    chart,
    datafeed: config.datafeed,
    store,
    storage: shell.storage,
    intervalGroups: config.intervalGroups,
    searchCategories: config.searchCategories,
    searchExchanges: config.searchExchanges ?? [],
    searchPreviewPerExchange: config.searchPreviewPerExchange ?? 0,
    displayTimezone: config.displayTimezone,
    showLogo: config.symbolLogo,
    searchHotkey: config.searchHotkey,
    keyboardShortcuts: config.chartOptions.keyboardShortcuts !== false,
    drawingToolbar: config.drawingToolbar,
    attribution: config.attribution,
    contextMenuItems: config.contextMenuItems,
    priceAxisActions: config.priceAxisActions,
    drawingActions: config.drawingActions,
    toolsMenuItems: config.toolsMenuItems,
    settingsToggles: config.settingsToggles,
    settingsSections: config.settingsSections,
    legendValues: config.legendValues ?? "always",
    onIndicatorsClick: config.onIndicatorsClick,
    slots: shell.slots,
    multi: config.multi,
    setDrawbarCollapsed: shell.setDrawbarCollapsed,
    selectSymbol: (sym) => void load(sym, store.get().resolution),
    selectResolution: (res) => {
      const current = store.get().symbol;
      if (current) void load(current.symbol, res);
    },
    toggleFavoriteInterval: shell.toggleFavoriteInterval,
    addCustomInterval: shell.addCustomInterval,
    removeCustomInterval: shell.removeCustomInterval,
    toggleFavoriteTool: shell.toggleFavoriteTool,
    setKeepDrawing: shell.setKeepDrawing,
    setCursorMode: shell.setCursorMode,
    setMagnetMode: shell.setMagnetMode,
    setDrawingsHidden: shell.setDrawingsHidden,
    setSearchOpen: (open, target = "symbol") => store.set(open ? { searchOpen: true, searchTarget: target } : { searchOpen: false }),
    screenshot: () => {
      const s3 = store.get();
      chart.takeScreenshot({ legend: true }).toBlob((blob) => {
        if (!blob) return;
        const a4 = document.createElement("a");
        a4.href = URL.createObjectURL(blob);
        a4.download = `${s3.symbol?.symbol ?? "chart"}_${s3.resolution}_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.png`;
        a4.click();
        setTimeout(() => URL.revokeObjectURL(a4.href), 1e3);
      });
    },
    toggleFullscreen: shell.toggleFullscreen
  };
  J(/* @__PURE__ */ a3(Overlay, { ctx }), overlayHost);
  return {
    stage,
    chart,
    store,
    ctx,
    canSearch: typeof config.datafeed.searchSymbols === "function",
    load,
    setDisplayTimezone: (timeZone) => {
      chart.setDisplayTimezone(timeZone);
      ctx.displayTimezone = timeZone;
    },
    destroy: () => {
      offs.forEach((off) => off());
      J(null, overlayHost);
      chart.destroy();
      stage.remove();
    }
  };
}

// src/trading-chart.tsx
function openWidgetDialog(pane, kind) {
  if (kind === "volumeSettings" && !pane.chart.settings.volume) pane.chart.setSettings({ volume: true });
  pane.store.set({ dialog: { kind } });
}
var DEFAULT_INTERVAL_GROUPS = [
  { id: "ticks", intervals: ["10T", "100T", "1000T"] },
  { id: "minutes", intervals: ["1", "5", "15", "30"] },
  { id: "hours", intervals: ["60", "240"] },
  { id: "days", intervals: ["1D", "1W", "1M", "3M", "6M", "12M"] }
];
var DEFAULT_FAVORITE_INTERVALS = ["1", "5", "15", "60", "240", "1D"];
var stockLike = (i3) => i3.type === "stock" || i3.type === "etf" || i3.type === "index";
var DEFAULT_SEARCH_CATEGORIES = [
  { id: "all", label: { ko: "\uC804\uCCB4", en: "All" }, match: () => true },
  { id: "kr-stock", label: { ko: "\uAD6D\uB0B4\uC8FC\uC2DD", en: "KR stocks" }, match: (i3) => stockLike(i3) && i3.country === "KR" },
  { id: "global-stock", label: { ko: "\uD574\uC678\uC8FC\uC2DD", en: "Global stocks" }, match: (i3) => stockLike(i3) && i3.country !== "KR" },
  { id: "crypto", label: { ko: "\uCF54\uC778", en: "Crypto" }, match: (i3) => i3.type === "crypto" },
  { id: "futures", label: { ko: "\uC120\uBB3C", en: "Futures" }, match: (i3) => i3.type === "futures" }
];
function defaultDisplayTimezone(locale, explicit) {
  return explicit ?? (locale === "ko" ? "Asia/Seoul" : defaultTimeZone());
}
function createTradingChart(container, options) {
  const {
    datafeed,
    symbol,
    resolution = "1D",
    intervalGroups = DEFAULT_INTERVAL_GROUPS,
    favoriteIntervals,
    onFavoriteIntervalsChange,
    searchCategories = DEFAULT_SEARCH_CATEGORIES,
    searchExchanges = [],
    searchPreviewPerExchange = 0,
    storageKey = "funnest-charts",
    searchHotkey = true,
    symbolLogo = true,
    drawingToolbar = true,
    chartType = "candles",
    attribution = true,
    colorScheme = "system",
    contextMenuItems,
    priceAxisActions,
    drawingActions,
    settingsToggles,
    settingsSections,
    toolsMenuItems,
    legendValues,
    onIndicatorsClick,
    theme,
    strings,
    direction,
    ...chartOptions
  } = options;
  const locale = chartOptions.locale ??= browserLocale2();
  const displayTimezone = defaultDisplayTimezone(locale, chartOptions.displayTimezone);
  const shell = createShell(container, {
    colorScheme,
    theme,
    direction: direction ?? (locale === "ko" ? "kr" : "global"),
    storageKey,
    drawingToolbar,
    favoriteIntervals: favoriteIntervals ?? DEFAULT_FAVORITE_INTERVALS,
    onFavoriteIntervalsChange
  });
  const pane = createPane(shell, {
    datafeed,
    chartOptions,
    displayTimezone,
    resolution,
    chartType,
    intervalGroups,
    searchCategories,
    searchExchanges,
    searchPreviewPerExchange,
    symbolLogo,
    searchHotkey,
    drawingToolbar,
    attribution,
    contextMenuItems,
    priceAxisActions,
    drawingActions,
    settingsToggles,
    settingsSections,
    toolsMenuItems,
    legendValues,
    onIndicatorsClick,
    strings
  });
  shell.main.insertBefore(pane.stage, shell.rangeHost);
  shell.setPanes(() => [pane]);
  const unbindKeys = bindWidgetKeys(shell, () => pane, searchHotkey, void 0, chartOptions.keyboardShortcuts !== false);
  J(/* @__PURE__ */ a3(Toolbar, { ctx: pane.ctx }), shell.toolbarHost);
  J(/* @__PURE__ */ a3(RangeBar, { ctx: pane.ctx }), shell.rangeHost);
  if (shell.drawbarHost) J(/* @__PURE__ */ a3(DrawingToolbar, { ctx: pane.ctx }), shell.drawbarHost);
  void pane.load(symbol, resolution);
  return {
    chart: pane.chart,
    slots: shell.slots,
    openDialog: (kind) => openWidgetDialog(pane, kind),
    setSymbol: (sym, res) => pane.load(sym, res ?? pane.store.get().resolution),
    setResolution: (res) => {
      const current = pane.store.get().symbol;
      return current ? pane.load(current.symbol, res) : Promise.resolve();
    },
    setLocale: (locale2) => {
      pane.chart.setLocale(locale2);
      pane.store.set({ locale: locale2 });
    },
    setDisplayTimezone: (timeZone) => pane.setDisplayTimezone(timeZone),
    save: () => pane.chart.save(),
    load: (state) => pane.chart.load(state),
    setTheme: shell.setTheme,
    setColorScheme: shell.setColorScheme,
    destroy: () => {
      unbindKeys();
      J(null, shell.toolbarHost);
      if (shell.drawbarHost) J(null, shell.drawbarHost);
      pane.destroy();
      shell.destroy();
    }
  };
}

// src/multi-chart.tsx
import { browserLocale as browserLocale3, parseChartState } from "./core.js";
var DEFAULT_SYNC = { crosshair: true, time: false, symbol: false, interval: false, indicators: false };
function PaneTab({ pane, index, active, onSelect }) {
  const s3 = useStore(pane.store);
  const t3 = stringsOf(s3);
  return /* @__PURE__ */ a3("button", { class: "fnc-pane-tab", role: "tab", "aria-selected": active, onClick: onSelect, children: [
    /* @__PURE__ */ a3("span", { class: "fnc-pane-tab-num", children: index + 1 }),
    s3.symbol?.name ?? `${t3.pane} ${index + 1}`,
    /* @__PURE__ */ a3("small", { children: resolutionLabel(s3.resolution, s3.locale) })
  ] });
}
function PaneTabs({ multi, panes }) {
  const m3 = useStore(multi.store);
  const visible = panes().slice(0, paneCount(LAYOUTS[m3.layout]));
  if (!m3.narrow || visible.length < 3) return null;
  return /* @__PURE__ */ a3("div", { class: "fnc-pane-tabs", role: "tablist", children: visible.map((p3, i3) => /* @__PURE__ */ a3(PaneTab, { pane: p3, index: i3, active: i3 === m3.active, onSelect: () => multi.activate(i3) })) });
}
function createMultiChart(container, options) {
  const {
    datafeed,
    panes: paneSpecs,
    layout: initialLayout = "1",
    sync: initialSync,
    narrowWidth = 640,
    resolution = "1D",
    intervalGroups = DEFAULT_INTERVAL_GROUPS,
    favoriteIntervals,
    onFavoriteIntervalsChange,
    searchCategories = DEFAULT_SEARCH_CATEGORIES,
    searchExchanges = [],
    searchPreviewPerExchange = 0,
    storageKey = "funnest-charts",
    searchHotkey = true,
    symbolLogo = true,
    drawingToolbar = true,
    chartType = "candles",
    attribution = true,
    colorScheme = "system",
    contextMenuItems,
    priceAxisActions,
    drawingActions,
    settingsToggles,
    settingsSections,
    toolsMenuItems,
    legendValues,
    onIndicatorsClick,
    theme,
    strings,
    direction,
    ...chartOptions
  } = options;
  if (paneSpecs.length === 0) throw new Error("funnest-charts: createMultiChart needs at least one pane");
  const locale = chartOptions.locale ??= browserLocale3();
  let displayTimezone = defaultDisplayTimezone(locale, chartOptions.displayTimezone);
  const shell = createShell(container, {
    colorScheme,
    theme,
    direction: direction ?? (locale === "ko" ? "kr" : "global"),
    storageKey,
    drawingToolbar,
    favoriteIntervals: favoriteIntervals ?? DEFAULT_FAVORITE_INTERVALS,
    onFavoriteIntervalsChange
  });
  shell.root.classList.add("fnc-multi");
  const tabsHost = div("fnc-pane-tabs-host");
  shell.root.insertBefore(tabsHost, shell.body);
  const grid = div("fnc-grid");
  shell.main.insertBefore(grid, shell.rangeHost);
  const parking = div("fnc-parking", shell.root);
  const listeners = /* @__PURE__ */ new Map();
  const emit = (event, payload) => {
    for (const l3 of listeners.get(event) ?? []) l3(payload);
  };
  let stateQueued = false;
  const queueState = () => {
    if (stateQueued) return;
    stateQueued = true;
    queueMicrotask(() => {
      stateQueued = false;
      emit("stateChange", void 0);
    });
  };
  const store = new Store({
    layout: isLayoutId(initialLayout) ? initialLayout : "1",
    sync: { ...DEFAULT_SYNC, ...initialSync },
    active: 0,
    maximized: null,
    narrow: false
  });
  let sizes = {};
  const panes = [];
  const stale = /* @__PURE__ */ new Set();
  const cells = [];
  let driver = -1;
  const visibleCount = () => Math.min(paneCount(LAYOUTS[store.get().layout]), MAX_PANES);
  const visible = () => panes.slice(0, visibleCount());
  const controls = {
    store,
    setLayout: (layout) => setLayout(layout),
    setSync: (patch) => setSync(patch),
    activate: (index) => activate(index),
    toggleMaximize: (index) => toggleMaximize(index),
    swapPanes: (a4, b) => swapPanes(a4, b),
    dragPane: (e3, handle) => dragPane(e3, handle),
    applySettings: (patch) => {
      for (const p3 of panes) p3.chart.setSettings(patch);
    }
  };
  function makePane(index, spec) {
    const pane = createPane(shell, {
      datafeed,
      chartOptions,
      displayTimezone,
      resolution: spec.resolution ?? resolution,
      chartType,
      intervalGroups,
      searchCategories,
      searchExchanges,
      searchPreviewPerExchange,
      symbolLogo,
      searchHotkey,
      drawingToolbar,
      // One badge for the whole widget, not one per pane.
      attribution: attribution && index === 0,
      contextMenuItems,
      priceAxisActions,
      drawingActions,
      settingsToggles,
      settingsSections,
      toolsMenuItems,
      legendValues,
      onIndicatorsClick,
      multi: controls
    });
    const cell = div("fnc-pane");
    cell.appendChild(pane.stage);
    const touch = () => {
      driver = panes.indexOf(pane);
      if (driver >= 0 && driver !== store.get().active) activate(driver);
    };
    cell.addEventListener("pointerdown", touch, true);
    cell.addEventListener("wheel", () => driver = panes.indexOf(pane), { capture: true, passive: true });
    const c3 = pane.chart;
    c3.on("crosshairMove", (info) => {
      if (!store.get().sync.crosshair || info?.source === "sync") return;
      for (const other of visible()) if (other !== pane) other.chart.setSyncedCrosshair(info ? info.time : null);
    });
    c3.on("visibleRangeChange", () => {
      if (panes[driver] !== pane) return;
      if (c3.settings.timeLink === "follow") followTime(pane);
    });
    c3.on("barClick", ({ time }) => {
      const link = c3.settings.timeLink;
      if (time === null || link === "off" || visible().length < 2) return;
      if (markTime === time) return setMark(null);
      setMark(time);
      if (link === "jump" || link === "follow") {
        for (const other of visible()) if (other !== pane) void other.chart.goToTime(time);
      }
    });
    c3.on("settingsChange", (s3) => {
      if (s3.timeLink === "off" && markTime !== null) setMark(null);
    });
    marks.set(pane, c3.addOverlay({ render: (rc) => drawMark(rc) }));
    c3.on("symbolChange", (info) => {
      queueState();
      if (panes[store.get().active] !== pane) return;
      const res = c3.currentResolution;
      const { sync } = store.get();
      if (!sync.symbol && !sync.interval) return;
      for (const other of visible()) {
        if (other === pane) continue;
        const sym = sync.symbol ? info.symbol : other.chart.symbolInfo?.symbol;
        const r3 = sync.interval && res ? res : other.chart.currentResolution ?? other.store.get().resolution;
        if (sym && (sym !== other.chart.symbolInfo?.symbol || r3 !== other.chart.currentResolution)) void other.load(sym, r3);
      }
    });
    c3.on("indicatorsChange", (list) => {
      if (store.get().sync.indicators && panes[store.get().active] === pane) shareIndicators(pane, list);
    });
    c3.on("stateChange", queueState);
    panes[index] = pane;
    cells[index] = cell;
    void pane.load(spec.symbol, spec.resolution ?? resolution);
    return pane;
  }
  function shareIndicators(from, list = from.chart.getIndicators()) {
    const json = JSON.stringify(list);
    for (const other of visible()) {
      if (other === from || JSON.stringify(other.chart.getIndicators()) === json) continue;
      other.chart.setIndicators(JSON.parse(json));
    }
  }
  let markTime = null;
  const marks = /* @__PURE__ */ new Map();
  function setMark(time) {
    markTime = time;
    for (const m3 of marks.values()) m3.redraw();
  }
  function drawMark(rc) {
    if (markTime === null || visible().length < 2) return;
    const x3 = rc.coords.timeToX(markTime);
    if (!(x3 >= 0 && x3 <= rc.coords.plotWidth)) return;
    rc.painter.line(x3, 0, x3, rc.coords.height, rc.palette.accent, 1.5, [5, 4]);
  }
  const following = /* @__PURE__ */ new Set();
  function followTime(from) {
    const range = from.chart.getVisibleTimeRange();
    if (!range) return;
    const mid = (range.from + range.to) / 2;
    const res = from.chart.currentResolution;
    for (const other of visible()) {
      if (other === from) continue;
      if (other.chart.currentResolution === res) {
        other.chart.setVisibleTimeRange(range);
        continue;
      }
      const own = other.chart.getVisibleTimeRange();
      const first = other.chart.bars[0];
      if (!own || !first) continue;
      if (mid < first.time) {
        if (following.has(other)) continue;
        following.add(other);
        void other.chart.goToTime(mid).finally(() => following.delete(other));
        continue;
      }
      const span = own.to - own.from;
      other.chart.setVisibleTimeRange({ from: mid - span / 2, to: mid + span / 2 });
    }
  }
  function ensurePanes(count) {
    for (let i3 = 0; i3 < Math.min(count, panes.length); i3++) {
      const old = panes[i3];
      if (!stale.has(old)) continue;
      stale.delete(old);
      const src = panes[store.get().active] ?? panes[0];
      if (src && src !== old && !stale.has(src) && src.chart.symbolInfo) void old.chart.load({ ...src.chart.save(), drawings: {} });
    }
    for (let i3 = panes.length; i3 < count; i3++) {
      const src = panes[store.get().active] ?? panes[0];
      const given = paneSpecs[i3];
      const spec = given ?? {
        symbol: src?.chart.symbolInfo?.symbol ?? paneSpecs[0].symbol,
        resolution: src?.chart.currentResolution ?? src?.store.get().resolution ?? resolution
      };
      const pane = makePane(i3, spec);
      if (!src) continue;
      if (!given && src.chart.symbolInfo) {
        const state = src.chart.save();
        void pane.chart.load({ ...state, drawings: {} });
      } else {
        const { symbolWatermark, replayWatermark } = src.chart.settings;
        pane.chart.setSettings({ symbolWatermark, replayWatermark });
      }
    }
  }
  function buildNode(node, path, layout) {
    if (typeof node === "number") return cells[node];
    const box = div(`fnc-split fnc-split-${node.dir}`);
    const key = `${layout}:${path}`;
    const weights = sizesFor(sizes, key, node.children.length);
    const children = node.children.map((child, i3) => {
      const el = buildNode(child, path ? `${path}.${i3}` : String(i3), layout);
      el.style.flex = `${weights[i3]} 1 0px`;
      return el;
    });
    children.forEach((el, i3) => {
      box.appendChild(el);
      if (i3 < children.length - 1) box.appendChild(makeSplitter(box, node.dir, key, i3, children));
    });
    return box;
  }
  function makeSplitter(box, dir, key, i3, children) {
    const bar = div(`fnc-splitter fnc-splitter-${dir}`);
    bar.setAttribute("role", "separator");
    bar.setAttribute("aria-orientation", dir === "row" ? "vertical" : "horizontal");
    let last = null;
    const apply = (next) => {
      sizes = { ...sizes, [key]: next };
      next.forEach((w2, j2) => children[j2].style.flex = `${w2} 1 0px`);
      queueState();
    };
    bar.addEventListener("pointerdown", (e3) => {
      bar.setPointerCapture(e3.pointerId);
      last = dir === "row" ? e3.clientX : e3.clientY;
      shell.root.classList.add(dir === "row" ? "fnc-resizing-x" : "fnc-resizing-y");
    });
    bar.addEventListener("pointermove", (e3) => {
      if (last === null) return;
      const pos = dir === "row" ? e3.clientX : e3.clientY;
      const length = dir === "row" ? box.clientWidth : box.clientHeight;
      if (length <= 0) return;
      apply(resizePair(sizesFor(sizes, key, children.length), i3, (pos - last) / length));
      last = pos;
    });
    const end = () => {
      last = null;
      shell.root.classList.remove("fnc-resizing-x", "fnc-resizing-y");
    };
    bar.addEventListener("pointerup", end);
    bar.addEventListener("pointercancel", end);
    bar.addEventListener("dblclick", () => apply(Array(children.length).fill(1)));
    return bar;
  }
  function renderGrid() {
    const s3 = store.get();
    const count = visibleCount();
    for (let i3 = 0; i3 < panes.length; i3++) {
      if (i3 >= count) parking.appendChild(cells[i3]);
      cells[i3].classList.toggle("fnc-pane-active", i3 === s3.active && count > 1);
    }
    const stacked = s3.narrow && count === 2;
    const single = s3.maximized ?? (s3.narrow && !stacked ? s3.active : null);
    const top = single !== null && single < count ? cells[single] : stacked ? buildNode(LAYOUTS["2-rows"], "", "2-rows") : buildNode(LAYOUTS[s3.layout], "", s3.layout);
    top.style.flex = "1 1 0px";
    grid.replaceChildren(top);
    shell.root.classList.toggle("fnc-split-on", count > 1 && single === null);
  }
  function bindToolbar() {
    const pane = panes[store.get().active];
    J(/* @__PURE__ */ a3(Toolbar, { ctx: pane.ctx }, store.get().active), shell.toolbarHost);
    J(/* @__PURE__ */ a3(RangeBar, { ctx: pane.ctx }, store.get().active), shell.rangeHost);
    if (shell.drawbarHost) J(/* @__PURE__ */ a3(DrawingToolbar, { ctx: pane.ctx }, store.get().active), shell.drawbarHost);
  }
  function activate(index) {
    const s3 = store.get();
    if (index < 0 || index >= visibleCount() || index === s3.active) return;
    panes[s3.active]?.chart.setDrawingTool(null);
    store.set({ active: index, maximized: s3.maximized === null ? null : index });
    bindToolbar();
    renderGrid();
    emit("activeChange", { index, chart: panes[index].chart });
    queueState();
  }
  function setLayout(layout) {
    if (!isLayoutId(layout)) return;
    const count = paneCount(LAYOUTS[layout]);
    ensurePanes(count);
    const s3 = store.get();
    for (const p3 of panes.slice(count)) p3.chart.setSyncedCrosshair(null);
    store.set({ layout, maximized: null, active: Math.min(s3.active, count - 1) });
    if (s3.active !== store.get().active) bindToolbar();
    if (s3.sync.indicators) shareIndicators(panes[store.get().active]);
    renderGrid();
    emit("layoutChange", { layout, panes: count });
    queueState();
  }
  function setSync(patch) {
    if (patch.time !== void 0) {
      const { time, ...rest } = patch;
      if (time) controls.applySettings({ timeLink: "follow" });
      else if (panes[store.get().active]?.chart.settings.timeLink === "follow") controls.applySettings({ timeLink: "off" });
      patch = rest;
    }
    const before = store.get().sync;
    const sync = { ...before, ...patch, time: false };
    store.set({ sync });
    const active = panes[store.get().active];
    if (!sync.crosshair) for (const p3 of panes) p3.chart.setSyncedCrosshair(null);
    if (sync.indicators && !before.indicators) shareIndicators(active);
    if (sync.symbol && !before.symbol || sync.interval && !before.interval) {
      const info = active.chart.symbolInfo;
      const res = active.chart.currentResolution;
      for (const other of visible()) {
        if (other === active || !info) continue;
        const sym = sync.symbol ? info.symbol : other.chart.symbolInfo?.symbol ?? info.symbol;
        const r3 = sync.interval && res ? res : other.chart.currentResolution ?? other.store.get().resolution;
        if (sym !== other.chart.symbolInfo?.symbol || r3 !== other.chart.currentResolution) void other.load(sym, r3);
      }
    }
    queueState();
  }
  function toggleMaximize(index) {
    const s3 = store.get();
    const target = index ?? s3.active;
    if (s3.maximized !== null) store.set({ maximized: null });
    else if (visibleCount() > 1) {
      if (target !== s3.active) activate(target);
      store.set({ maximized: target });
    }
    renderGrid();
  }
  function swapPanes(a4, b) {
    const count = visibleCount();
    const ok = (i3) => Number.isInteger(i3) && i3 >= 0 && i3 < count;
    if (a4 === b || !ok(a4) || !ok(b)) return;
    const moved = (i3) => i3 === a4 ? b : i3 === b ? a4 : i3;
    [panes[a4], panes[b]] = [panes[b], panes[a4]];
    [cells[a4], cells[b]] = [cells[b], cells[a4]];
    driver = moved(driver);
    const s3 = store.get();
    const active = moved(s3.active);
    store.set({ active, maximized: s3.maximized === null ? null : moved(s3.maximized) });
    if (active !== s3.active) bindToolbar();
    renderGrid();
    if (active !== s3.active) emit("activeChange", { index: active, chart: panes[active].chart });
    emit("layoutChange", { layout: s3.layout, panes: count });
    queueState();
  }
  let cancelDrag = null;
  function dragPane(e3, handle) {
    if (e3.button !== 0 || cancelDrag) return;
    const cell = cells.find((c3) => c3.contains(handle));
    if (!cell) return;
    e3.preventDefault();
    const { pointerId, clientX: x0, clientY: y0 } = e3;
    let ghost = null;
    let target = null;
    const aim = (next) => {
      if (next === target) return;
      target?.classList.remove("fnc-pane-drop");
      next?.classList.add("fnc-pane-drop");
      target = next;
    };
    const move = (ev) => {
      if (ev.pointerId !== pointerId) return;
      if (!ghost) {
        if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 5) return;
        ghost = div("fnc-pane-ghost", shell.root);
        ghost.textContent = panes[cells.indexOf(cell)]?.chart.symbolInfo?.name ?? "";
        cell.classList.add("fnc-pane-moving");
        shell.root.classList.add("fnc-moving-pane");
      }
      ghost.style.transform = `translate(${ev.clientX + 12}px, ${ev.clientY + 12}px)`;
      aim(
        cells.slice(0, visibleCount()).find((c3) => {
          const r3 = c3.getBoundingClientRect();
          return c3 !== cell && ev.clientX >= r3.left && ev.clientX < r3.right && ev.clientY >= r3.top && ev.clientY < r3.bottom;
        }) ?? null
      );
    };
    const end = () => {
      aim(null);
      ghost?.remove();
      cell.classList.remove("fnc-pane-moving");
      shell.root.classList.remove("fnc-moving-pane");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
      window.removeEventListener("keydown", key, true);
      cancelDrag = null;
    };
    const up = (ev) => {
      if (ev.pointerId !== pointerId) return;
      const to = target;
      end();
      if (to) swapPanes(cells.indexOf(cell), cells.indexOf(to));
    };
    const cancel = (ev) => ev.pointerId === pointerId && end();
    const key = (ev) => {
      if (ev.key !== "Escape") return;
      ev.preventDefault();
      ev.stopPropagation();
      end();
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
    window.addEventListener("keydown", key, true);
    cancelDrag = end;
  }
  const offPrefs = shell.onPreferences((prefs) => emit("preferencesChange", prefs));
  makePane(0, paneSpecs[0]);
  ensurePanes(Math.max(visibleCount(), Math.min(paneSpecs.length, MAX_PANES)));
  shell.setPanes(() => panes);
  bindToolbar();
  J(/* @__PURE__ */ a3(PaneTabs, { multi: controls, panes: () => panes }), tabsHost);
  renderGrid();
  const resize = new ResizeObserver(() => {
    const narrow = shell.root.clientWidth > 0 && shell.root.clientWidth < narrowWidth;
    if (narrow === store.get().narrow) return;
    store.set({ narrow });
    renderGrid();
  });
  resize.observe(shell.root);
  const unbindKeys = bindWidgetKeys(
    shell,
    () => panes[store.get().active] ?? null,
    searchHotkey,
    (e3) => {
      if (!e3.altKey || e3.ctrlKey || e3.metaKey) return false;
      if (e3.key === "Enter") {
        toggleMaximize();
        return true;
      }
      const digit = /^Digit([1-8])$/.exec(e3.code)?.[1];
      if (!digit) return false;
      activate(Number(digit) - 1);
      return true;
    },
    chartOptions.keyboardShortcuts !== false
  );
  const save = () => {
    const s3 = store.get();
    return { version: 1, layout: s3.layout, sync: { ...s3.sync }, active: s3.active, sizes: { ...sizes }, panes: panes.filter((p3) => !stale.has(p3)).map((p3) => p3.chart.save()) };
  };
  return {
    slots: shell.slots,
    get charts() {
      return visible().map((p3) => p3.chart);
    },
    get activeChart() {
      return panes[store.get().active].chart;
    },
    get activeIndex() {
      return store.get().active;
    },
    get layout() {
      return store.get().layout;
    },
    get sync() {
      return { ...store.get().sync };
    },
    openDialog: (kind) => openWidgetDialog(panes[store.get().active], kind),
    setLayout,
    setSync,
    activate,
    toggleMaximize,
    swapPanes,
    setSymbol: (sym, res) => {
      const pane = panes[store.get().active];
      return pane.load(sym, res ?? pane.store.get().resolution);
    },
    setResolution: (res) => {
      const pane = panes[store.get().active];
      const current = pane.store.get().symbol;
      return current ? pane.load(current.symbol, res) : Promise.resolve();
    },
    setLocale: (locale2) => {
      for (const p3 of panes) {
        p3.chart.setLocale(locale2);
        p3.store.set({ locale: locale2 });
      }
    },
    setDisplayTimezone: (timeZone) => {
      if (timeZone === displayTimezone) return;
      new Intl.DateTimeFormat("en-US", { timeZone });
      displayTimezone = timeZone;
      for (const p3 of panes) p3.setDisplayTimezone(timeZone);
    },
    setTheme: shell.setTheme,
    setColorScheme: shell.setColorScheme,
    save,
    load: async (input) => {
      const raw = input;
      if (!raw || typeof raw !== "object" || raw.version !== 1 || !Array.isArray(raw.panes) || raw.panes.length === 0) {
        throw new Error("funnest-charts: unsupported multi-chart state (expected version 1)");
      }
      const states = raw.panes.slice(0, MAX_PANES).map((p3) => parseChartState(p3));
      sizes = raw.sizes && typeof raw.sizes === "object" ? { ...raw.sizes } : {};
      const layout = isLayoutId(raw.layout) ? raw.layout : "1";
      stale.clear();
      ensurePanes(Math.max(states.length, paneCount(LAYOUTS[layout])));
      store.set({ sync: { ...DEFAULT_SYNC, ...raw.sync } });
      setLayout(layout);
      activate(Math.min(Math.max(0, Number(raw.active) || 0), visibleCount() - 1));
      await Promise.all(states.map((state, i3) => panes[i3].chart.load(state)));
      for (const p3 of panes.slice(Math.max(states.length, visibleCount()))) stale.add(p3);
      if (raw.sync?.time && panes.every((p3) => p3.chart.settings.timeLink === "off")) controls.applySettings({ timeLink: "follow" });
      store.set({ sync: { ...store.get().sync, time: false } });
    },
    setCursorMode: shell.setCursorMode,
    preferences: () => shell.preferences(),
    setPreferences: (patch) => shell.setPreferences(patch),
    on: (event, listener) => {
      let set = listeners.get(event);
      if (!set) listeners.set(event, set = /* @__PURE__ */ new Set());
      set.add(listener);
      return () => set.delete(listener);
    },
    destroy: () => {
      cancelDrag?.();
      offPrefs();
      unbindKeys();
      resize.disconnect();
      J(null, shell.toolbarHost);
      if (shell.drawbarHost) J(null, shell.drawbarHost);
      J(null, tabsHost);
      for (const p3 of panes) p3.destroy();
      listeners.clear();
      shell.destroy();
    }
  };
}
export {
  DEFAULT_FAVORITE_INTERVALS,
  DEFAULT_INTERVAL_GROUPS,
  DEFAULT_SEARCH_CATEGORIES,
  LAYOUTS,
  LAYOUT_GROUPS,
  MAX_PANES,
  STRINGS,
  createMultiChart,
  createTradingChart,
  paneCount,
  resolutionLabel,
  stringsOf
};
