/**
 * Bidirectional ITRANS (v5.30) <-> Unicode Devanagari Transliteration Engine
 * Preserved core logic from the original Santipur OT site.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SantipurTranslit = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const VOW_IND = {
    'RRi': 'ऋ', 'RRI': 'ॠ', 'R^i': 'ऋ', 'R^I': 'ॠ',
    'LLi': 'ऌ', 'LLI': 'ॡ', 'L^i': 'ऌ', 'L^I': 'ॡ',
    'aa': 'आ', 'ii': 'ई', 'uu': 'ऊ', 'ai': 'ऐ', 'au': 'औ',
    'A': 'आ', 'I': 'ई', 'U': 'ऊ', 'a': 'अ', 'i': 'इ', 'u': 'उ', 'e': 'ए', 'o': 'ओ'
  };

  const VOW_MAT = {
    'RRi': 'ृ', 'RRI': 'ॄ', 'R^i': 'ृ', 'R^I': 'ॄ',
    'LLi': 'ॢ', 'LLI': 'ॣ', 'L^i': 'ॢ', 'L^I': 'ॣ',
    'aa': 'ा', 'ii': 'ी', 'uu': 'ू', 'ai': 'ै', 'au': 'ौ',
    'A': 'ा', 'I': 'ी', 'U': 'ू', 'a': '', 'i': 'ि', 'u': 'ु', 'e': 'े', 'o': 'ो'
  };

  const CONS_MAP = {
    'kSh': 'क्ष', 'dny': 'ज्ञ', 'j~n': 'ज्ञ', 'GY': 'ज्ञ',
    'chh': 'छ', 'Ch': 'छ', 'ch': 'च',
    'kh': 'ख', 'gh': 'घ', 'jh': 'झ',
    'Th': 'ठ', 'Dh': 'ढ', 'th': 'थ', 'dh': 'ध',
    'ph': 'फ', 'bh': 'भ', 'sh': 'श', 'Sh': 'ष',
    '~N': 'ङ', 'N^': 'ङ', '~n': 'ञ', 'JN': 'ञ',
    'k': 'क', 'g': 'ग', 'c': 'च', 'j': 'ज',
    'T': 'ट', 'D': 'ड', 'N': 'ण',
    't': 'त', 'd': 'द', 'n': 'न',
    'p': 'प', 'b': 'ब', 'm': 'म',
    'y': 'य', 'r': 'र', 'l': 'ल', 'L': 'ळ', 'v': 'व', 'w': 'व',
    's': 'स', 'h': 'ह', 'x': 'क्ष'
  };

  const MISC_ITRANS = {
    'AUM': 'ॐ', 'OM': 'ॐ',
    '.N': 'ँ', '.m': 'ं', '.n': 'ं', 'M': 'ं',
    'H': 'ः', '.a': 'ऽ', '||': '॥', '|': '।'
  };

  const DEVA_VOW_TO_ITRANS = {
    'अ': 'a', 'आ': 'A', 'इ': 'i', 'ई': 'I', 'उ': 'u', 'ऊ': 'U',
    'ऋ': 'R^i', 'ॠ': 'R^I', 'ऌ': 'L^i', 'ॡ': 'L^I',
    'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au'
  };

  const DEVA_MAT_TO_ITRANS = {
    'ा': 'A', 'ि': 'i', 'ी': 'I', 'ु': 'u', 'ू': 'U',
    'ृ': 'R^i', 'ॄ': 'R^I', 'ॢ': 'L^i', 'ॣ': 'L^I',
    'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au'
  };

  const DEVA_CONS_TO_ITRANS = {
    'क': 'k', 'ख': 'kh', 'ग': 'g', 'घ': 'gh', 'ङ': '~N',
    'च': 'ch', 'छ': 'Ch', 'ज': 'j', 'झ': 'jh', 'ञ': '~n',
    'ट': 'T', 'ठ': 'Th', 'ड': 'D', 'ढ': 'Dh', 'ण': 'N',
    'त': 't', 'थ': 'th', 'द': 'd', 'ध': 'dh', 'न': 'n',
    'प': 'p', 'फ': 'ph', 'ब': 'b', 'भ': 'bh', 'म': 'm',
    'य': 'y', 'र': 'r', 'ल': 'l', 'ळ': 'L', 'व': 'v',
    'श': 'sh', 'ष': 'Sh', 'स': 's', 'ह': 'h'
  };

  const VIR = '्';
  const vowKeys = Object.keys(VOW_IND).sort(function (a, b) { return b.length - a.length; });
  const consKeys = Object.keys(CONS_MAP).sort(function (a, b) { return b.length - a.length; });
  const miscKeys = Object.keys(MISC_ITRANS).sort(function (a, b) { return b.length - a.length; });

  function itransToDeva(s) {
    if (!s) return '';
    let out = '';
    let i = 0;
    while (i < s.length) {
      const rest = s.slice(i);
      if (rest.startsWith('||')) { out += '॥'; i += 2; continue; }
      if (rest.startsWith('|'))  { out += '।'; i += 1; continue; }
      if (rest.startsWith('AUM') || rest.startsWith('OM')) {
        const len = rest.startsWith('AUM') ? 3 : 2;
        if (i + len >= s.length || !/[a-zA-Z\^~]/.test(s[i + len])) {
          out += 'ॐ';
          i += len;
          continue;
        }
      }
      let matchedC = null;
      for (let c = 0; c < consKeys.length; c++) {
        if (rest.startsWith(consKeys[c])) { matchedC = consKeys[c]; break; }
      }
      if (matchedC) {
        out += CONS_MAP[matchedC];
        i += matchedC.length;
        const after = s.slice(i);
        let matchedV = null;
        for (let v = 0; v < vowKeys.length; v++) {
          if (after.startsWith(vowKeys[v])) { matchedV = vowKeys[v]; break; }
        }
        if (matchedV) {
          out += VOW_MAT[matchedV];
          i += matchedV.length;
        } else {
          out += VIR;
        }
        continue;
      }
      let matchedV = null;
      for (let v = 0; v < vowKeys.length; v++) {
        if (rest.startsWith(vowKeys[v])) { matchedV = vowKeys[v]; break; }
      }
      if (matchedV) { out += VOW_IND[matchedV]; i += matchedV.length; continue; }

      let matchedM = null;
      for (let m = 0; m < miscKeys.length; m++) {
        if (rest.startsWith(miscKeys[m])) { matchedM = miscKeys[m]; break; }
      }
      if (matchedM) { out += MISC_ITRANS[matchedM]; i += matchedM.length; continue; }

      out += s[i];
      i++;
    }
    return out;
  }

  function devaToItrans(s) {
    if (!s) return '';
    let out = '';
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (DEVA_CONS_TO_ITRANS[ch]) {
        out += DEVA_CONS_TO_ITRANS[ch];
        const nx = s[i + 1];
        if (nx === VIR) {
          i++;
        } else if (DEVA_MAT_TO_ITRANS[nx]) {
          out += DEVA_MAT_TO_ITRANS[nx];
          i++;
        } else {
          out += 'a';
        }
      } else if (DEVA_VOW_TO_ITRANS[ch]) {
        out += DEVA_VOW_TO_ITRANS[ch];
      } else if (ch === 'ं') { out += 'M'; }
      else if (ch === 'ः') { out += 'H'; }
      else if (ch === 'ँ') { out += '.N'; }
      else if (ch === 'ऽ') { out += '.a'; }
      else if (ch === 'ॐ') { out += 'OM'; }
      else if (ch === '।') { out += '|'; }
      else if (ch === '॥') { out += '||'; }
      else { out += ch; }
    }
    return out;
  }

  const PRESETS = {
    repha: {
      unicode: 'व्यर्थं वीर्यं कार्यं धर्मं सर्वं पूर्णं सूर्यं\nअर्थीं अर्थें अर्थैं अर्थों अर्थौं',
      itrans: 'vyarthaM vIryaM kAryaM dharmaM sarvaM pUrNaM sUryaM\narthIM artheM arthaiM arthoM arthauM'
    },
    gita: {
      unicode: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥',
      itrans: 'karmaNyevAdhikAraste mA phaleShu kadAchana |\nmA karmaphalaheturbhUrmA te sa~Ngo.astvakarmaNi ||'
    },
    isha: {
      unicode: 'ईशा वास्यमिदं सर्वं यत्किञ्च जगत्यां जगत् ।\nतेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम् ॥',
      itrans: 'IshA vAsyamidaM sarvaM yatki~ncha jagatyAM jagat |\ntena tyaktena bhu~njIthA mA gR^idhaH kasyasviddhanam ||'
    },
    conjuncts: {
      unicode: 'पञ्च पञ्चम किञ्चित् अञ्चल वाञ्छा पञ्जरम् राज्ञी\nद्व्यक्षर बद्ध्य धृतराष्ट्र संस्कृतम् श्री',
      itrans: 'pa~ncha pa~nchama ki~nchit a~nchala vA~nChA pa~njaram rAj~nI\ndvyakShara baddhya dhR^itarAShTra saMskR^itam shrI'
    },
    vedic: {
      unicode: 'अ॑ इ॒ उ᳚ ꣳ अ‐ब\nॐ श्री गणेशाय नमः ॥',
      itrans: 'a॑ i॒ u᳚ ꣳ a‐ba\nOM shrI gaNeshAya namaH ||'
    }
  };

  const QUICK_KEYS = {
    itrans: ['A', 'I', 'U', 'R^i', 'R^I', 'L^i', 'M', 'H', '.N', '~N', '~n', 'T', 'Th', 'D', 'Dh', 'N', 'sh', 'Sh', 'Ch', 'kSh', 'j~n', '.a', '|', '||', 'OM', '॑', '॒', '᳚', 'ꣳ'],
    unicode: ['ा', 'ि', 'ी', 'ु', 'ू', 'ृ', 'ॄ', 'े', 'ै', 'ो', 'ौ', '्', 'ं', 'ः', 'ँ', 'ऽ', 'ॐ', '।', '॥', '॑', '॒', '᳚', 'ꣳ']
  };

  return {
    itransToDeva: itransToDeva,
    devaToItrans: devaToItrans,
    PRESETS: PRESETS,
    QUICK_KEYS: QUICK_KEYS
  };
});
