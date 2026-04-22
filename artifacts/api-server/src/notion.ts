import { ReplitConnectors } from '@replit/connectors-sdk';
import type { ConsultationRequest, AssessmentSubmission, NewsletterSubscriber, LongevityAssessment } from '@workspace/db';

async function notionCreatePage(properties: Record<string, any>, databaseId: string): Promise<string | undefined> {
  const connectors = new ReplitConnectors();
  const response = await connectors.proxy("notion", "/v1/pages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Notion-Version": "2022-06-28",
    },
    body: JSON.stringify({
      parent: { database_id: databaseId },
      properties,
    }),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Notion API error ${response.status}: ${body}`);
  }
  try {
    const json: any = await response.json();
    return json?.id;
  } catch {
    return undefined;
  }
}

async function notionPatchPage(pageId: string, properties: Record<string, any>): Promise<void> {
  const connectors = new ReplitConnectors();
  const response = await connectors.proxy("notion", `/v1/pages/${pageId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      "Notion-Version": "2022-06-28",
    },
    body: JSON.stringify({ properties }),
  });
  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Notion PATCH error ${response.status}: ${body}`);
  }
}

function isYmd(value: string | null | undefined): boolean {
  return !!value && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

export async function createConsultationPage(data: ConsultationRequest): Promise<void> {
  const dbId = process.env.NOTION_CONSULTATION_DB_ID;
  if (!dbId) {
    console.warn('NOTION_CONSULTATION_DB_ID not set, skipping Notion sync');
    return;
  }

  const properties: Record<string, any> = {
    'Name': {
      title: [{ text: { content: `${data.firstName} ${data.lastName}` } }],
    },
    'Email': {
      email: data.email,
    },
    'Interest': {
      select: { name: data.interest },
    },
    'Message': {
      rich_text: [{ text: { content: data.message.substring(0, 2000) } }],
    },
    'Status': {
      select: { name: 'New' },
    },
    'Submitted': {
      date: { start: new Date(data.createdAt).toISOString() },
    },
  };

  if (data.phone) {
    properties['Phone'] = { phone_number: data.phone };
  }

  await notionCreatePage(properties, dbId);
}

export async function createAssessmentPage(data: AssessmentSubmission): Promise<void> {
  const dbId = process.env.NOTION_ASSESSMENT_DB_ID;
  if (!dbId) {
    console.warn('NOTION_ASSESSMENT_DB_ID not set, skipping Notion sync');
    return;
  }

  const helpWithItems = data.helpWith.split(',').map(s => s.trim()).filter(Boolean);
  const conditionItems = data.diagnosedConditions.split(',').map(s => s.trim()).filter(Boolean);

  const properties: Record<string, any> = {
    'Name': {
      title: [{ text: { content: data.fullName } }],
    },
    'Email': {
      email: data.email,
    },
    'Phone': {
      phone_number: data.phone,
    },
    'Age Range': {
      select: { name: data.ageRange },
    },
    'Help With': {
      multi_select: helpWithItems.map(name => ({ name })),
    },
    'Success Outcome': {
      rich_text: [{ text: { content: data.successOutcome.substring(0, 2000) } }],
    },
    'Diagnosed Conditions': {
      multi_select: conditionItems.map(name => ({ name })),
    },
    'Prescription Medication': {
      select: { name: data.prescriptionMedication },
    },
    'Nutrition': {
      select: { name: data.lifestyleStatement },
    },
    'Sleep Quality': {
      select: { name: data.sleepQuality },
    },
    'Weekly Activity': {
      select: { name: data.weeklyActivity },
    },
    'Support Type': {
      select: { name: data.supportType },
    },
    'Readiness': {
      select: { name: data.readiness },
    },
    'Submitted': {
      date: { start: new Date(data.createdAt).toISOString() },
    },
  };

  if (data.medicationsList) {
    properties['Medications List'] = {
      rich_text: [{ text: { content: data.medicationsList.substring(0, 2000) } }],
    };
  }

  if (data.doctorNotes) {
    properties['Doctor Notes'] = {
      rich_text: [{ text: { content: data.doctorNotes.substring(0, 2000) } }],
    };
  }

  await notionCreatePage(properties, dbId);
}

export async function createLongevityPage(data: LongevityAssessment): Promise<void> {
  const dbId = process.env.NOTION_LONGEVITY_DB_ID;
  if (!dbId) {
    console.warn('NOTION_LONGEVITY_DB_ID not set, skipping Notion sync');
    return;
  }

  // Mandatory: minimal property set that we expect to always succeed so the
  // submission lands in Notion even if some optional columns are misconfigured.
  const mandatory: Record<string, any> = {
    'Name': {
      title: [{ text: { content: data.fullName } }],
    },
    'Submitted': {
      date: { start: new Date(data.createdAt).toISOString() },
    },
  };

  // Build all the other properties as discrete entries so we can patch them
  // one-by-one if the bulk write fails.
  const optional: Record<string, any> = {};

  optional['Phone'] = { phone_number: data.phone };

  // dateOfBirth is stored as YYYY-MM-DD; send as a Notion date so it works
  // whether the column is a date or rich_text (we fall back per-property).
  if (isYmd(data.dateOfBirth)) {
    optional['Date of Birth'] = { date: { start: data.dateOfBirth } };
  } else {
    optional['Date of Birth'] = { rich_text: [{ text: { content: data.dateOfBirth } }] };
  }

  optional['Chronic Illnesses'] = { select: { name: data.chronicIllnesses } };
  optional['Current Medications'] = { select: { name: data.currentMedications } };
  optional['Consent Given'] = { select: { name: data.consentGiven } };
  optional['Daily Diet'] = { rich_text: [{ text: { content: data.dailyDiet.substring(0, 2000) } }] };
  optional['Main Goals'] = { rich_text: [{ text: { content: data.mainGoals.substring(0, 2000) } }] };

  const optionalSelects: [string, string | null][] = [
    ['Surgeries/Hospital Stays', data.surgeriesHospitalStays],
    ['Known Allergies', data.knownAllergies],
    ['Family Illnesses', data.familyIllnesses],
    ['Sleep Hours', data.sleepHours],
    ['Feeling Depressed', data.feelingDepressed],
    ['Low Interest', data.feelingLowInterest],
    ['Anxiety/Stress', data.anxietyStress],
    ['Smokes Tobacco', data.smokesTobacco],
    ['Alcohol Consumption', data.alcoholConsumption],
    ['Recreational Drugs', data.recreationalDrugs],
    ['Health Satisfaction', data.healthSatisfaction],
    ['Accessibility Needs', data.accessibilityNeeds],
  ];

  for (const [key, val] of optionalSelects) {
    if (val) {
      optional[key] = { select: { name: val } };
    }
  }

  const optionalTexts: [string, string | null | undefined][] = [
    ['Chronic Illnesses Details', data.chronicIllnessesDetails],
    ['Surgeries Details', data.surgeriesDetails],
    ['Medications Details', data.medicationsDetails],
    ['Allergies Details', data.allergiesDetails],
    ['Family Illnesses Details', data.familyIllnessesDetails],
    ['Weekly Activity', data.weeklyActivity],
    ['Daily Routine', data.dailyRoutine],
    ['Anxiety Details', data.anxietyDetails],
    ['Recreational Drugs Details', data.recreationalDrugsDetails],
    ['Past Programmes', data.pastProgrammes],
    ['Accessibility Details', data.accessibilityDetails],
    ['Anything Else', data.anythingElse],
  ];

  for (const [key, val] of optionalTexts) {
    if (val) {
      optional[key] = {
        rich_text: [{ text: { content: val.substring(0, 2000) } }],
      };
    }
  }

  // Fast path: try a single create with everything.
  try {
    await notionCreatePage({ ...mandatory, ...optional }, dbId);
    return;
  } catch (err: any) {
    console.error('Notion longevity bulk create failed, falling back to per-property writes:', err?.message || err);
  }

  // Fallback: create with mandatory only so a row at least exists, then patch
  // each optional property individually so a single bad property cannot drop
  // the whole submission.
  let pageId: string | undefined;
  try {
    pageId = await notionCreatePage(mandatory, dbId);
  } catch (err: any) {
    console.error('Notion longevity mandatory create failed; submission not synced:', err?.message || err);
    return;
  }

  if (!pageId) {
    console.error('Notion longevity create returned no page id; cannot patch optional properties');
    return;
  }

  for (const [key, value] of Object.entries(optional)) {
    try {
      await notionPatchPage(pageId, { [key]: value });
    } catch (err: any) {
      console.error(`Notion longevity property "${key}" failed:`, err?.message || err);
      // Type-mismatch fallback: if the column wasn't the type we sent,
      // retry as rich_text so the answer is still captured somewhere.
      const textFallback = coerceToRichText(value);
      if (textFallback) {
        try {
          await notionPatchPage(pageId, { [key]: textFallback });
          console.warn(`Notion longevity property "${key}" recovered as rich_text fallback`);
        } catch (err2: any) {
          console.error(`Notion longevity property "${key}" rich_text fallback also failed:`, err2?.message || err2);
        }
      }
    }
  }
}

function coerceToRichText(value: any): { rich_text: { text: { content: string } }[] } | null {
  if (!value || typeof value !== 'object') return null;
  let content: string | undefined;
  if (value.rich_text) return null; // already tried as rich_text
  if (value.date?.start) content = String(value.date.start);
  else if (value.select?.name) content = String(value.select.name);
  else if (value.phone_number) content = String(value.phone_number);
  else if (value.email) content = String(value.email);
  else if (value.number !== undefined) content = String(value.number);
  if (!content) return null;
  return { rich_text: [{ text: { content: content.substring(0, 2000) } }] };
}

export async function createNewsletterPage(data: NewsletterSubscriber): Promise<void> {
  const dbId = process.env.NOTION_NEWSLETTER_DB_ID;
  if (!dbId) {
    console.warn('NOTION_NEWSLETTER_DB_ID not set, skipping Notion sync');
    return;
  }

  await notionCreatePage({
    'Email': {
      title: [{ text: { content: data.email } }],
    },
    'Subscribed': {
      date: { start: new Date(data.createdAt).toISOString() },
    },
  }, dbId);
}
