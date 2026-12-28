import{O as H,f as C,g as P,k as I,r as b,s as $}from"./chunk.FYLLQ7DS.js";import{m as O}from"./chunk.5UZCBAMX.js";var R=(e=20)=>b(I(e)).replace(/=/g,"");function T(e,t,{digits:o=6,alg:a="sha1"}={}){let s=new Uint8Array(8),u=BigInt(Math.max(0,Math.floor(t)));for(let f=7;f>=0;f--)s[f]=Number(u&255n),u>>=8n;let i=H(a,e,s),d=i.at(-1)&15,p=(i[d]&127)*2**24+(i[d+1]<<16)+(i[d+2]<<8)+i[d+3];return String(p%10**o).padStart(o,"0")}var v=(e,t=30)=>Math.floor(e/1e3/t),z=(e,t,{period:o=30,...a}={})=>T($(e),v(t,o),a);function D(e,t,o,a=1,s={}){let u=v(o,s.period??30),i=$(e),d=String(t).replace(/\s/g,"");for(let p=0;p<=a;p++)for(let f of p?[u-p,u+p]:[u])if(T(i,f,s)===d)return f;return null}var y=(e,t,o)=>`otpauth://totp/${encodeURIComponent(e)}:${encodeURIComponent(t)}?secret=${o}&issuer=${encodeURIComponent(e)}&algorithm=SHA1&digits=6&period=30`;function L(e){let t=/^otpauth:\/\/totp\/([^?]+)\?(.*)$/i.exec(String(e).trim());if(!t)return null;let o=new URLSearchParams(t[2]),a=(o.get("secret")??"").toUpperCase().replace(/[\s=]/g,"");if(!/^[A-Z2-7]{8,}$/.test(a))return null;let[s,u]=decodeURIComponent(t[1]).split(":");return{issuer:o.get("issuer")??(u?s:""),account:(u??s).trim(),secret:a,digits:+(o.get("digits")??6),period:+(o.get("period")??30)}}var A=`Usage: oathtool [OPTION]... [KEY [OTP]]...
Generate and validate OATH one-time passwords.  KEY and OTP is the string '-'
to read from standard input, '@FILE' to read from indicated filename, or a hex
encoded value (not recommended on multi-user systems).

  -h, --help                    Print help and exit
  -V, --version                 Print version and exit
      --hotp                    use event-based HOTP mode  (default=on)
      --totp[=MODE]             use time-variant TOTP mode (values "SHA1",
                                  "SHA256", or "SHA512")  (default=\`SHA1')
  -b, --base32                  use base32 encoding of KEY instead of hex
                                  (default=off)
  -c, --counter=COUNTER         HOTP counter value
  -s, --time-step-size=DURATION TOTP time-step duration  (default=\`30s')
  -S, --start-time=TIME         when to start counting time steps for TOTP
                                  (default=\`1970-01-01 00:00:00 UTC')
  -N, --now=TIME                use this time as current time for TOTP
                                  (default=\`now')
  -d, --digits=DIGITS           number of digits in one-time password
  -w, --window=WIDTH            number of additional OTPs to generate or
                                  validate against
  -v, --verbose                 explain what is being done  (default=off)

Report bugs to: oath-toolkit-help@nongnu.org
oathtool home page: <https://www.nongnu.org/oath-toolkit/>
General help using GNU software: <https://www.gnu.org/gethelp/>
`,N=e=>{let t=/^(\d+)\s*(s|sec|second|seconds|m|min|minute|minutes|h|hour|hours)?$/.exec(e);return t?t[1]*({m:60,h:3600}[(t[2]??"s")[0]]??1):null};function G(e){let t={digits:6,window:0,counter:0,step:30},o=[],a=[...e.args],s=n=>{throw new O(`oathtool: ${n}
`,1)},u={d:"digits",w:"window",c:"counter",s:"step",N:"now",S:"start"};for(let n=0;n<a.length;n++){let r=a[n],c;if(r==="--help"||r==="-h")return e.out(A),0;if(r==="-V"||r==="--version")return e.out(`oathtool (OATH Toolkit) 2.6.11
`),0;if(c=/^--totp(?:=(\w+))?$/.exec(r)){t.totp=(c[1]??"SHA1").toLowerCase(),["sha1","sha256","sha512"].includes(t.totp)||s(`invalid argument, "${c[1]}", for option \`--totp'`);continue}if(r==="--hotp"){t.totp=null;continue}if(r==="--base32"){t.b=1;continue}if(r==="--verbose"){t.v=1;continue}if(c=/^--(digits|window|counter|time-step-size|now|start-time)(?:=(.*))?$/.exec(r)){let h=c[2]??a[++n];h===void 0&&s(`option '--${c[1]}' requires an argument`),t[{"time-step-size":"step","start-time":"start"}[c[1]]??c[1]]=h;continue}if(/^--/.test(r)&&s(`unrecognized option '${r}'`),/^-[^-]/.test(r)){for(let h=1;h<r.length;h++){let m=r[h];if(m==="b")t.b=1;else if(m==="v")t.v=1;else if(u[m]){let U=r.slice(h+1)||a[++n];U===void 0&&s(`option requires an argument -- '${m}'`),t[u[m]]=U;break}else s(`invalid option -- '${m}'`)}continue}o.push(r)}if(!o.length)return e.out(A),0;let i=o[0];i==="-"?i=String(e.stdin??"").split(`
`)[0]:i[0]==="@"&&(i=e.vfs.read(e.abs(i.slice(1)),e.who).split(`
`)[0]);let d;if(t.b)try{if(d=$(i),!i.trim())throw 0}catch{return e.err(`oathtool: base32 decoding failed: Base32 string is invalid
`),1}else{if(!/^([0-9a-f]{2})*$/i.test(i))return e.err(`oathtool: hex decoding of secret key failed
`),1;d=P(i)}let p=+t.digits;if(![6,7,8].includes(p))return e.err(`oathtool: only digits 6, 7 and 8 are supported
`),1;let f=t.totp??"sha1",x=N(String(t.step));if(!x)return e.err(`oathtool: cannot parse time step size \`${t.step}'
`),1;let w=e.sh.now();if(t.now!==void 0){let n=/^@(\d+)$/.exec(t.now);if(w=n?n[1]*1e3:Date.parse(String(t.now).replace(" UTC","Z").replace(/^(\d{4}-\d\d-\d\d) (\d\d:\d\d(:\d\d)?)Z?$/,"$1T$2Z")),Number.isNaN(w))return e.err(`oathtool: cannot parse time \`${t.now}'
`),1}let l=t.totp!==void 0&&t.totp!==null?v(w,x):+t.counter,g=Math.max(0,+t.window||0);t.v&&e.out(`Hex secret: ${C(d)}
Base32 secret: ${b(d)}
Digits: ${p}
Window size: ${g}
`+(t.totp?`TOTP mode: ${f.toUpperCase()}
Step size (seconds): ${x}
Start time: 1970-01-01 00:00:00 UTC (0)
Current time: ${new Date(w).toISOString().slice(0,19).replace("T"," ")} UTC (${Math.floor(w/1e3)})
Counter: 0x${l.toString(16).toUpperCase()} (${l})
`:`Start counter: 0x${l.toString(16).toUpperCase()} (${l})
`)+`
`);let S=o[1]==="-"?String(e.stdin??"").trim():o[1];if(S===void 0){for(let n=0;n<=g;n++)e.out(T(d,l+n,{digits:p,alg:f})+`
`);return 0}for(let n=0;n<=g;n++)for(let r of t.totp&&n?[l-n,l+n]:[l+n])if(T(d,r,{digits:p,alg:f})===S)return e.out(`${n}
`),0;return e.err('oathtool: password "'+S+'" not found in range '+(t.totp?`${l-g} .. ${l+g}`:`${l} .. ${l+g}`)+`
`),2}export{R as a,v as b,z as c,D as d,y as e,L as f,G as g};
