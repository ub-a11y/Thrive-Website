import { ReplitConnectors } from '@replit/connectors-sdk';
import type { ConsultationRequest, AssessmentSubmission, NewsletterSubscriber } from '@shared/schema';

async function notionCreatePage(properties: Record<string, any>, databaseId: string): Promise<void> {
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
    'Lifestyle': {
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
