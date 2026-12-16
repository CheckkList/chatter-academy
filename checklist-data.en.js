// =====================================================
// 📝 CHECKLIST TEXT (ENGLISH)
// Edit only this file. Do not touch script.js.
// Keep it identical in structure to checklist-data.js (Russian).
//
// section:
//   group - big group heading (same for neighbouring sections)
//   title - section title
//   note  - hint under the title (optional)
//   tag   - colour stripe on the left: manual | priority | mass | common
//   tasks - list of tasks (each line in quotes, separated by commas)
// =====================================================

const sections = [
    {
        title: "🌅 Shift preparation",
        tasks: [
            "Sit down at your computer, smile, get ready to make money 💵.",
            "10–15 minutes before the shift starts — prepare the mass messages for the upcoming shift.",
            "Start of the shift — notify the Team Lead in the work chat (the shift start structure is pinned in the work chat)."
        ]
    },

    {
        group: "🔥 During the shift",
        title: "✋ 1. Manual processing",
        tag: "manual",
        note: "Lists with priority for manual processing. No mass messages go here, write to each fan by hand.",
        tasks: [
            "Process all unread and pending messages, check recent chats for unanswered messages (list ✏️IGNORE) and work through them if there are any.",
            "Process the list ✏️ Active Spenders_OM and write to your own whales, if you have any (within the first 2 hours of the shift).",
            "Process the list 🌱 24H_OM, write by hand to every fan in the list.",
            "Process the list ALTERNATIVE 24H, write by hand to every fan in the list (new fans from Alternative traffic are here, they do not show up in notifications).",
            "Process the list ALTERNATIVE NO MESSAGE, write by hand to every fan in the list if the profile has it (these are paying fans from Alternative traffic who were not messaged personally).",
            "Process the list «Вернулись» (Returned), write personally by hand to every fan in the list.",
            "Process the list «Не Вернулись» (Not returned), write personally by hand to every fan in the list.",
            "Process the lists B🤑500-1000 and A💰1000+ — write by hand to active fans, and for fans who do not read the chat use resend in ChatterSpace (we change the resend text once a week).",
            "During the shift check the list ✏️IGNORE and write to fans who were left unanswered.",
            "During the shift add active chats to the list CHATTING NOW «СМЕНА» (when the fan gives ANY reply).",
            "During the shift add all new fans to the «NEW FANS» list of the current month, then write to each one individually with a manual welcome message and a follow-up (within the first 10 minutes after the subscription).",
            "During the shift go through online fans and online spenders in «Spenders Online»."
        ]
    },

    {
        group: "🔥 During the shift",
        title: "🤖 2. PriorityDM from OnlyMonster",
        tag: "priority",
        note: "Lists where we send the priority mass message from the OnlyMonster bot (Priority tab)",
        tasks: [
            "Launch the bot mass message to the lists «No Pay Ignore», «No Spend Chatting», NEW FANS (last 3 months), spend lists $1-500, Alternative $ (check with the Team Lead), 72H.",
            "In the bot exclusions set the active chats exclusion = 6 hours and exclude all lists that must not get the message (check with the Team Lead). Also set Auto unsend message after 8h.",
            "Use {displayName|name} in the text, provided that all fans in the list have been renamed (check with the Team Lead)."
        ]
    },

    {
        group: "🔥 During the shift",
        title: "📢 3. Mass DM from OnlyFans",
        tag: "mass",
        note: "Lists where we send the mass message from OnlyFans itself.",
        tasks: [
            "Launch the OnlyFans mass message in the first hour of the shift (and then keep the sending frequency set by the Team Lead) and cancel all previous mass messages from the other chatters.",
            "Start with Exclude. Exclude: «ACTIVE CHATS СМЕНА», NO MASS, ОСОБОЕ ВНИМАНИЕ (Special attention), CUSTOM, all spend lists, all lists marked with ❌, and also the lists where we have sent or plan to send Priority, as well as all the lists that must be written out personally by hand.",
            "In Send To choose only Fans and Following."
        ]
    },

    {
        group: "🔥 During the shift",
        title: "📌 4. General duties",
        tag: "common",
        note: "Duties not related to mass messages.",
        tasks: [
            "Check the latest transactions on the profile for active sexting sessions or for missing follow-ups / after-sale care.",
            "After talking to a fan, leave notes and update lists."
        ]
    },

    {
        title: "🌙 End of shift",
        tasks: [
            "10 minutes before the end of the shift — start wrapping up. Cancel all OnlyFans mass messages (the Priority mass message cancels itself if everything was set correctly).",
            "End of the shift — notify the Team Lead in the work chat, send the fans report and the cash report, and log the cash in the table via the bot @secret_agency_hr_bot."
        ]
    }
];
