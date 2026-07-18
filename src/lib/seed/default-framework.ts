import prisma from "@/lib/prisma"
import { Frequency, InputType, ApprovalType } from "@prisma/client"

export async function seedDefaultFramework(workspaceId: string) {
  // ────────────────────────────────────────────────────────
  // PILLAR 1: Network Marketing
  // ────────────────────────────────────────────────────────
  const networkPillar = await prisma.pillar.create({
    data: {
      workspaceId,
      name: "Network Marketing",
      description: "Core revenue generating activities",
      orderIndex: 0,
      activities: {
        create: [
          // -- DAILY --
          {
            name: "New Contacts",
            question: "How many new people did you contact about the business today?",
            frequency: Frequency.DAILY,
            inputType: InputType.NUMBER,
            target: 10,
            xpReward: 10,
            orderIndex: 0,
            isRequired: true,
          },
          {
            name: "Follow Ups",
            question: "How many follow-ups did you complete today?",
            frequency: Frequency.DAILY,
            inputType: InputType.NUMBER,
            target: 10,
            xpReward: 15,
            orderIndex: 1,
            isRequired: true,
          },
          {
            name: "Read 1 Chapter",
            question: "Did you read at least one chapter today?",
            frequency: Frequency.DAILY,
            inputType: InputType.BOOLEAN,
            target: 1,
            xpReward: 10,
            orderIndex: 2,
            isRequired: true,
          },
          {
            name: "Watch Personal Development Video",
            question: "Did you watch a personal development video (30-60 mins)?",
            frequency: Frequency.DAILY,
            inputType: InputType.LONG_TEXT,
            xpReward: 15,
            orderIndex: 3,
            isRequired: true,
          },
          {
            name: "Attend Training",
            question: "Did you attend today's training?",
            frequency: Frequency.DAILY,
            inputType: InputType.BOOLEAN,
            xpReward: 20,
            orderIndex: 4,
            isRequired: true,
          },
          // -- WEEKLY --
          {
            name: "People Invited",
            question: "How many people did you invite this week?",
            frequency: Frequency.WEEKLY,
            inputType: InputType.NUMBER,
            target: 2,
            xpReward: 20,
            orderIndex: 5,
            isRequired: true,
          },
          {
            name: "Meetings Attended",
            question: "How many meetings did you attend this week?",
            frequency: Frequency.WEEKLY,
            inputType: InputType.NUMBER,
            target: 5,
            xpReward: 25,
            orderIndex: 6,
            isRequired: true,
          },
          {
            name: "Active Downlines",
            question: "How many active downlines do you have this week?",
            frequency: Frequency.WEEKLY,
            inputType: InputType.NUMBER,
            xpReward: 15,
            orderIndex: 7,
          },
          {
            name: "Book Completed",
            question: "Did you complete a book this week?",
            frequency: Frequency.WEEKLY,
            inputType: InputType.BOOLEAN,
            xpReward: 50,
            orderIndex: 8,
          },
          // -- MONTHLY --
          {
            name: "PV Completed",
            question: "What was your total PV completed this month?",
            frequency: Frequency.MONTHLY,
            inputType: InputType.NUMBER,
            xpReward: 50,
            orderIndex: 9,
            isRequired: true,
          },
          {
            name: "Active Downlines (Monthly)",
            question: "How many active downlines did you maintain this month?",
            frequency: Frequency.MONTHLY,
            inputType: InputType.NUMBER,
            xpReward: 30,
            orderIndex: 10,
          },
          {
            name: "New Downlines",
            question: "How many new downlines joined this month?",
            frequency: Frequency.MONTHLY,
            inputType: InputType.NUMBER,
            xpReward: 50,
            orderIndex: 11,
          },
          {
            name: "Office Attendance %",
            question: "What was your office attendance percentage?",
            frequency: Frequency.MONTHLY,
            inputType: InputType.PERCENTAGE,
            xpReward: 25,
            orderIndex: 12,
          },
          {
            name: "Signups",
            question: "How many total signups did you achieve this month?",
            frequency: Frequency.MONTHLY,
            inputType: InputType.NUMBER,
            target: 1,
            xpReward: 100,
            orderIndex: 13,
            isRequired: true,
          },
          {
            name: "Cheque Rally Attendance",
            question: "Did you attend the Cheque Rally?",
            frequency: Frequency.MONTHLY,
            inputType: InputType.BOOLEAN,
            xpReward: 50,
            orderIndex: 14,
          }
        ]
      }
    }
  })

  // ────────────────────────────────────────────────────────
  // PILLAR 2: Freelancing
  // ────────────────────────────────────────────────────────
  const freelancePillar = await prisma.pillar.create({
    data: {
      workspaceId,
      name: "Freelancing",
      description: "Digital agency and freelance operations",
      orderIndex: 1,
      activities: {
        create: [
          // -- DAILY --
          {
            name: "Scouted Prospects",
            question: "How many prospects did you scout today?",
            frequency: Frequency.DAILY,
            inputType: InputType.NUMBER,
            target: 30,
            xpReward: 15,
            orderIndex: 0,
            isRequired: true,
          },
          {
            name: "Follow Ups",
            question: "How many freelance follow-ups did you do?",
            frequency: Frequency.DAILY,
            inputType: InputType.NUMBER,
            target: 10,
            xpReward: 10,
            orderIndex: 1,
            isRequired: true,
          },
          {
            name: "Fiverr Accounts Created",
            question: "How many Fiverr accounts did you create today?",
            frequency: Frequency.DAILY,
            inputType: InputType.NUMBER,
            target: 2,
            xpReward: 20,
            orderIndex: 2,
          },
          {
            name: "Video / Course Watched",
            question: "Did you watch a course or instructional video today?",
            frequency: Frequency.DAILY,
            inputType: InputType.BOOLEAN,
            xpReward: 15,
            orderIndex: 3,
          },
          {
            name: "Skill Practiced",
            question: "Did you spend time practicing a high-income skill?",
            frequency: Frequency.DAILY,
            inputType: InputType.BOOLEAN,
            xpReward: 15,
            orderIndex: 4,
          },
          {
            name: "Gigs Created",
            question: "How many new gigs did you create today?",
            frequency: Frequency.DAILY,
            inputType: InputType.NUMBER,
            target: 3,
            xpReward: 25,
            orderIndex: 5,
          },
          // -- WEEKLY --
          {
            name: "Orders Made",
            question: "How many orders were placed this week?",
            frequency: Frequency.WEEKLY,
            inputType: InputType.NUMBER,
            xpReward: 30,
            orderIndex: 6,
          },
          {
            name: "Fiverr Accounts Created (Weekly)",
            question: "How many Fiverr accounts were created this week?",
            frequency: Frequency.WEEKLY,
            inputType: InputType.NUMBER,
            target: 10,
            xpReward: 50,
            orderIndex: 7,
          },
          {
            name: "Messages Sent",
            question: "How many outbound messages were sent?",
            frequency: Frequency.WEEKLY,
            inputType: InputType.NUMBER,
            target: 150,
            xpReward: 30,
            orderIndex: 8,
          },
          {
            name: "Orders Delivered",
            question: "How many orders did you successfully deliver?",
            frequency: Frequency.WEEKLY,
            inputType: InputType.NUMBER,
            xpReward: 40,
            orderIndex: 9,
          },
          {
            name: "Reviews Received",
            question: "How many 5-star reviews did you receive?",
            frequency: Frequency.WEEKLY,
            inputType: InputType.NUMBER,
            xpReward: 50,
            orderIndex: 10,
          },
          {
            name: "Replies Sent",
            question: "How many inbound replies did you handle?",
            frequency: Frequency.WEEKLY,
            inputType: InputType.NUMBER,
            xpReward: 20,
            orderIndex: 11,
          },
          {
            name: "Conversion Rate",
            question: "What was your conversion rate this week?",
            frequency: Frequency.WEEKLY,
            inputType: InputType.PERCENTAGE,
            xpReward: 25,
            orderIndex: 12,
          },
          // -- MONTHLY --
          {
            name: "Revenue",
            question: "What was your total revenue this month?",
            frequency: Frequency.MONTHLY,
            inputType: InputType.CURRENCY,
            xpReward: 100,
            orderIndex: 13,
            isRequired: true,
          },
          {
            name: "Clients",
            question: "How many unique clients did you serve this month?",
            frequency: Frequency.MONTHLY,
            inputType: InputType.NUMBER,
            xpReward: 50,
            orderIndex: 14,
          },
          {
            name: "Orders Completed",
            question: "How many total orders did you complete?",
            frequency: Frequency.MONTHLY,
            inputType: InputType.NUMBER,
            xpReward: 75,
            orderIndex: 15,
          },
          {
            name: "Portfolio Items Added",
            question: "How many new items did you add to your portfolio?",
            frequency: Frequency.MONTHLY,
            inputType: InputType.NUMBER,
            xpReward: 40,
            orderIndex: 16,
          }
        ]
      }
    }
  })

  return {
    networkPillar,
    freelancePillar
  }
}
