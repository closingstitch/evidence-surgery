const ONCO_ALIASES = {
  "breast cancer": "breast carcinoma|breast neoplasm|mammary carcinoma",
  "ductal carcinoma in situ": "DCIS|intraductal breast carcinoma",
  "lobular breast cancer": "invasive lobular carcinoma|lobular breast carcinoma",
  "HER2 positive breast cancer": "HER2-positive breast carcinoma|HER2 amplified breast cancer",
  "triple negative breast cancer": "triple-negative breast carcinoma|TNBC",
  "colon cancer": "colon carcinoma|colonic adenocarcinoma|colorectal cancer|colon neoplasm",
  "rectal cancer": "rectal carcinoma|rectal adenocarcinoma|rectal neoplasm|colorectal cancer",
  "colorectal liver metastases": "colorectal hepatic metastases|colorectal cancer liver metastasis|CRLM",
  "anal cancer": "anal carcinoma|anal squamous cell carcinoma",
  "esophageal adenocarcinoma": "esophageal cancer|oesophageal cancer|esophagogastric adenocarcinoma|oesophagogastric adenocarcinoma|gastroesophageal junction adenocarcinoma|gastro-oesophageal junction adenocarcinoma|GEJ adenocarcinoma",
  "esophageal squamous cell carcinoma": "esophageal cancer|oesophageal cancer|esophageal squamous carcinoma|oesophageal squamous carcinoma",
  "gastric cancer": "gastric adenocarcinoma|stomach cancer|gastric carcinoma|gastroesophageal junction adenocarcinoma|gastro-oesophageal junction adenocarcinoma|oesophagogastric adenocarcinoma|esophagogastric adenocarcinoma|gastric and gastroesophageal junction cancer",
  "gastrointestinal stromal tumor": "gastrointestinal stromal neoplasm|gastrointestinal stromal tumors|gastrointestinal stromal tumours",
  "pancreatic adenocarcinoma": "pancreatic cancer|pancreatic ductal adenocarcinoma|PDAC|pancreatic carcinoma",
  "pancreatic neuroendocrine tumor": "pancreatic neuroendocrine neoplasm|pancreatic NET|pancreatic islet cell tumor",
  "hepatocellular carcinoma": "HCC|primary liver cancer|hepatocellular cancer",
  "cholangiocarcinoma": "biliary tract cancer|bile duct cancer|intrahepatic cholangiocarcinoma|extrahepatic cholangiocarcinoma",
  "gallbladder cancer": "gallbladder carcinoma|biliary tract cancer",
  "thyroid cancer": "thyroid carcinoma|papillary thyroid carcinoma|follicular thyroid carcinoma|medullary thyroid carcinoma|anaplastic thyroid carcinoma",
  "adrenal tumor": "adrenocortical carcinoma|adrenal cancer|adrenal neoplasm",
  "pheochromocytoma": "phaeochromocytoma|paraganglioma",
  "cutaneous melanoma": "melanoma|skin melanoma|malignant melanoma",
  "acral melanoma": "acral lentiginous melanoma",
  "mucosal melanoma": "mucous membrane melanoma",
  "uveal melanoma": "ocular melanoma|choroidal melanoma",
  "retroperitoneal sarcoma": "retroperitoneal soft tissue sarcoma|retroperitoneal liposarcoma",
  "soft tissue sarcoma": "soft-tissue sarcoma|soft tissue malignancy",
  "liposarcoma": "dedifferentiated liposarcoma|myxoid liposarcoma|well differentiated liposarcoma",
  "leiomyosarcoma": "uterine leiomyosarcoma|soft tissue leiomyosarcoma",
  "desmoid tumor": "desmoid-type fibromatosis|aggressive fibromatosis",
  "synovial sarcoma": "synovial cell sarcoma",
  "small bowel adenocarcinoma": "small intestinal adenocarcinoma|small bowel cancer|duodenal adenocarcinoma",
  "small intestinal neuroendocrine tumor": "midgut neuroendocrine tumor|small bowel neuroendocrine tumour|midgut carcinoid",
  "head and neck squamous cell carcinoma": "HNSCC|head and neck cancer|head and neck carcinoma",
  "oral cavity cancer": "oral squamous cell carcinoma|oral cancer|tongue cancer",
  "oropharyngeal cancer": "oropharyngeal carcinoma|oropharyngeal squamous cell carcinoma",
  "laryngeal cancer": "laryngeal carcinoma|laryngeal squamous cell carcinoma",
  "salivary gland cancer": "salivary gland carcinoma|adenoid cystic carcinoma|mucoepidermoid carcinoma",
  "parathyroid disease": "parathyroid carcinoma|parathyroid cancer",
  "Barrett esophagus": "Barrett associated neoplasia|Barrett dysplasia",
  "liver transplantation": "hepatocellular carcinoma liver transplantation"
};
const expandedTerms = term => [...new Set(term.split(' OR ').flatMap(x=>[x,...(ONCO_ALIASES[x]||'').split('|').filter(Boolean)]))];
const oncologyTopic = term => term.split(' OR ').some(x=>Object.hasOwn(ONCO_ALIASES,x));
const oncologyLanes = {
 'Molecular and targeted':'biomarker OR mutation OR immunotherapy OR targeted OR MSI OR dMMR OR HER2 OR PD-L1 OR BRAF OR KIT OR PDGFRA OR BRCA OR NTRK OR checkpoint',
 'Perioperative':'neoadjuvant OR adjuvant OR perioperative OR preoperative OR postoperative OR induction OR consolidation',
 'Organ preservation':'surveillance OR watch-and-wait OR preservation OR nonoperative OR non-operative OR de-escalation OR omission OR response-adapted',
 'Follow-up and outcomes':'survival OR follow-up OR long-term OR recurrence OR progression OR pathological response OR pathologic response OR clinical complete response',
 'Early and emerging':'phase I OR phase II OR single-arm OR cohort OR feasibility OR basket OR umbrella OR expansion cohort' };
const quoted = x => '"'+x.replace(/["\\]/g,'')+'"';
const expandedPhrase = t => '('+expandedTerms(t).map(quoted).join(' OR ')+')';
const expandedPub = t => '('+expandedTerms(t).map(x=>quoted(x)+'[tiab] OR '+x).join(' OR ')+')';
