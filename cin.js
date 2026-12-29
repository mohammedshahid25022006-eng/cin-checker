// Pure decoding logic: no page code here, so it can be tested with Node.
const STATES = {AN:'Andaman and Nicobar Islands',AP:'Andhra Pradesh',AR:'Arunachal Pradesh',AS:'Assam',BR:'Bihar',CH:'Chandigarh',CT:'Chhattisgarh',CG:'Chhattisgarh',DD:'Daman and Diu',DL:'Delhi',DN:'Dadra and Nagar Haveli',GA:'Goa',GJ:'Gujarat',HP:'Himachal Pradesh',HR:'Haryana',JH:'Jharkhand',JK:'Jammu and Kashmir',KA:'Karnataka',KL:'Kerala',LA:'Ladakh',LD:'Lakshadweep',MH:'Maharashtra',ML:'Meghalaya',MN:'Manipur',MP:'Madhya Pradesh',MZ:'Mizoram',NL:'Nagaland',OR:'Odisha',OD:'Odisha',PB:'Punjab',PY:'Puducherry',RJ:'Rajasthan',SK:'Sikkim',TG:'Telangana',TS:'Telangana',TN:'Tamil Nadu',TR:'Tripura',UP:'Uttar Pradesh',UR:'Uttarakhand',UK:'Uttarakhand',UT:'Uttarakhand',WB:'West Bengal'};
const TYPES = {PLC:'Public limited company',PTC:'Private limited company',OPC:'One-person company',GOI:'Government company (Government of India)',SGC:'Government company (State Government)',NPL:'Not-for-profit company (Section 8)',FLC:'Public financial leasing company',FTC:'Private company, subsidiary of a foreign company',GAP:'Public general association',GAT:'Private general association',ULL:'Public company with unlimited liability',ULT:'Private company with unlimited liability'};
// [name, start, end, kind]
const PARTS = [['Listing status',0,1,'A'],['Industry code',1,6,'9'],['State',6,8,'A'],['Year',8,12,'9'],['Company type',12,15,'A'],['Registration number',15,21,'9']];

function clean(line) {
  return String(line).toUpperCase().replace(/[\u200B-\u200D\uFEFF\s]/g,'').replace(/[\u2010-\u2015\u2212]/g,'-').replace(/^["']+|["',;.]+$/g,'');
}

function decode(line, thisYear = new Date().getFullYear()) {
  const id = clean(line);
  const out = {input:String(line).trim(), id, valid:false, kind:'Unknown', errors:[], warnings:[], fields:{}, parts:[]};
  const fail = m => (out.errors.push(m), out);

  if (/^[A-Z]{3}-?\d{4}$/.test(id)) {
    out.kind = 'LLP';
    if (!id.includes('-')) return fail(`Missing hyphen. Did you mean ${id.slice(0,3)}-${id.slice(3)}?`);
    if (id.endsWith('0000')) return fail('The four digits cannot be 0000.');
    out.valid = true;
    out.fields = {Listed:'Unlisted (LLPs cannot list shares)', State:'Not part of an LLPIN', 'Year of incorporation':'Not part of an LLPIN', Type:'Limited liability partnership'};
    return out;
  }
  if (/[,;|]/.test(id)) return fail('More than one item on this line. Put each number on its own line.');
  if (/^F\d{5}$/.test(id)) return fail('This looks like a foreign company number (FCRN), which this tool does not check.');
  if (id.includes('-') && id.length < 12) return fail('An LLPIN is 3 letters, a hyphen and 4 digits, like AAA-1234.');
  if (id.length !== 21) return fail(`A CIN has 21 characters; this has ${id.length} (${id.length < 21 ? 21-id.length+' missing' : id.length-21+' extra'}). An LLPIN looks like AAA-1234.`);

  out.kind = 'Company';
  for (const [name,a,b,kind] of PARTS) {
    const text = id.slice(a,b);
    let ok = (kind === 'A' ? /^[A-Z]+$/ : /^\d+$/).test(text), msg = '';
    const where = b-a === 1 ? `Character ${a+1}` : `Characters ${a+1}–${b}`;
    if (!ok) msg = `${where} (${name.toLowerCase()}) must be ${kind === 'A' ? 'letters' : 'digits'}, found “${text}”.` + (/[OI01]/.test(text) ? ' Check for O/0 or I/1 mix-ups.' : '');
    else if (name === 'Listing status' && !'LU'.includes(text)) msg = `Character 1 must be L (listed) or U (unlisted), found “${text}”.`;
    else if (name === 'State' && !Object.hasOwn(STATES,text)) msg = `${where}: “${text}” is not a known state code.`;
    else if (name === 'Year' && (+text < 1850 || +text > thisYear)) msg = `${where}: year ${text} is outside 1850–${thisYear}.`;
    else if (name === 'Company type' && !Object.hasOwn(TYPES,text)) msg = `${where}: “${text}” is not a known company type.`;
    else if (name === 'Registration number' && text === '000000') msg = `${where}: the registration number cannot be all zeros.`;
    if (msg) { out.errors.push(msg); ok = false; }
    out.parts.push({name, text, ok});
  }
  if (out.errors.length) return out;

  out.valid = true;
  const type = id.slice(12,15);
  out.fields = {Listed: id[0] === 'L' ? 'Listed' : 'Unlisted', State: STATES[id.slice(6,8)], 'Year of incorporation': id.slice(8,12), Type: TYPES[type]};
  if (id[0] === 'L' && ['PTC','OPC','ULT','FTC','GAT'].includes(type)) out.warnings.push('Marked as listed, but this is a private company type. Verify against the MCA record.');
  return out;
}

if (typeof module !== 'undefined') module.exports = {decode, clean};
