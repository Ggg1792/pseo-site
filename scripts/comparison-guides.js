// Editorial comparisons based on vendor documentation, not benchmark results.
export const comparisonGuides = {
  'cursor-vs-windsurf': {
    title:'Cursor vs Windsurf: What to Test Before Switching Editors',
    category:'Coding',
    description:'Compare Cursor with Windsurf’s current Devin Desktop direction, then test cross-file edits, diff review and rollback before switching.',
    answer:'If you already work in Cursor, test your existing workflow before switching. If Windsurf is on your shortlist, evaluate the current Devin Desktop offering. Its documentation labels Cascade as legacy, so older Cascade demos do not establish what you will get today.',
    tools:[
      {name:'Cursor', label:'Current workflow baseline', fit:'Use your current Cursor installation as the baseline for context selection, multi-file edits and reviewing changes.', caution:'Cursor’s former pricing route currently shows Grok plan information. Confirm which subscription and usage limits apply to the editor before purchasing; do not rely on older Cursor pricing tables.', links:[['Cursor product site','https://cursor.com/'],['Current pricing route','https://cursor.com/pricing']]},
      {name:'Windsurf / Devin Desktop', label:'Evaluate the current product', fit:'The vendor describes local and cloud agent sessions and a built-in diff review workflow in Devin Desktop.', caution:'Confirm that the current installer, extensions and local or cloud workflow suit your team. The Cascade page is marked legacy and says Cascade is no longer offered in the agent selector.', links:[['Devin Desktop product page','https://windsurf.com/'],['Legacy Cascade documentation','https://docs.windsurf.com/windsurf/cascade/cascade'],['Current pricing route','https://windsurf.com/pricing']]}
    ],
    exercise:'In two clean branches of a disposable sample project, ask each editor to add an overdue filter to a task list. Specify the behavior for tasks with no due date and ask it to leave unrelated files alone. Use synthetic data and leave credentials out of the repo.',
    checks:[['Correctness','Run the same tests in both branches. Include one overdue task, one due today and one without a due date.'],['Scope','Check the diff for unrelated edits. Record which changes needed manual cleanup.'],['Review and rollback','Try rejecting one unwanted change and restoring the original branch. Record any steps you had to do by hand.']],
    decision:'Switch only if the second editor improves the workflow you use most. If both pass, compare setup time, the cost at your expected usage and how easily you can undo unwanted changes.'
  },
  'jasper-vs-copy-ai': {
    title:'Jasper vs Copy.ai: Brand Content or GTM Workflows?',
    category:'Marketing',
    description:'Choose between Jasper for on-brand campaign content and Copy.ai for repeatable go-to-market workflows. Use a small pilot to compare review time and cost.',
    answer:'Start with Jasper if inconsistent campaign drafts are the problem. Shortlist Copy.ai if your team needs to repeat a multi-step go-to-market process using structured inputs. If all you need is an occasional draft, test your existing tools before buying either.',
    tools:[
      {name:'Jasper', label:'Brand-controlled content', fit:'Jasper documents Brand Voices and reusable brand knowledge. Its public Pro plan lists one seat, two Brand Voices, five Knowledge assets, and three Audiences.', caution:'The public Pro page lists $69 per seat per month. Verify billing, seat needs and brand limits before buying; check Business separately if more people need to collaborate.', links:[['Jasper pricing','https://www.jasper.ai/pricing'],['Brand context documentation','https://www.jasper.ai/brand-voice']]},
      {name:'Copy.ai', label:'Repeatable GTM processes', fit:'Copy.ai positions its platform around go-to-market workflows. Its pricing page lists Chat and workflow-credit tiers separately.', caution:'Check which tier includes the workflow and credits you need. The public Growth example lists 20,000 workflow credits per month and $12,000 billed annually. That annual commitment is worth testing against real volume before signing.', links:[['Copy.ai pricing','https://www.copy.ai/prices'],['Copy.ai GTM overview','https://www.copy.ai/workflows']]}
    ],
    exercise:'Use a fictional product brief, a short style guide and a list of approved claims. Ask for one launch email and one landing-page introduction. Then change the audience and repeat. For a workflow trial, check whether both runs can use the same structured inputs without re-entering the brief.',
    checks:[['Brand voice','Mark generic or off-brand phrases and count how many need rewriting.'],['Factual accuracy','Flag any feature, price, guarantee or customer quote missing from the brief.'],['Cost at your volume','Record setup time, review time and credits consumed. If you expect 20 runs and 5 reruns, budget for 25 runs using your measured usage.']],
    decision:'Pay for the smallest plan that covers your actual seat count and workflow. A cleaner first draft has value only if it reduces review work without introducing claims your team cannot support.'
  }
};
