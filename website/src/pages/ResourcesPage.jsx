import { githubRepos, youtubeChannels, videoCourses } from '../data/roadmap';
import { ExternalLink, GitFork, Video, BookOpen, FileText } from 'lucide-react';

const practiceExams = [
  { name: 'Tutorials Dojo Free Sampler', url: 'https://portal.tutorialsdojo.com/courses/free-aws-certified-generative-ai-developer-professional-practice-exams-sampler/', questions: 30, cost: 'Free' },
  { name: 'Official AWS Practice Questions', url: 'https://skillbuilder.aws/learn/HSEKTD11NX/', questions: 20, cost: 'Free' },
  { name: 'Tutorials Dojo Full Practice Exams', url: 'https://tutorialsdojo.com/', questions: '200+', cost: '~$25' },
  { name: 'Udemy: 4 Mock Exams (Maarek)', url: 'https://www.udemy.com/', questions: 275, cost: '~$15' },
  { name: 'Whizlabs Practice Tests', url: 'https://www.whizlabs.com/', questions: '200+', cost: 'Subscription' },
];

const studyGuides = [
  { name: 'KodeKloud Complete Study Guide', url: 'https://kodekloud.com/blog/the-complete-aws-certified-generative-ai-developer-professional-aip-c01-study-guide/' },
  { name: 'Tutorials Dojo Study Path', url: 'https://tutorialsdojo.com/aws-certified-generative-ai-developer-professional-study-path-aip-c01-exam-guide/' },
  { name: 'Amr Abed\'s Study Plan', url: 'https://amrabed.medium.com/the-only-aip-c01-study-plan-you-need-fda948411879' },
  { name: 'AWS Builder Blog - Exam Prep', url: 'https://builder.aws.com/content/3Dw1sHKBU4WlzLEfEzTuuKH6syQ/how-i-prepared-for-the-aws-certified-generative-ai-developer-professional-exam' },
];

export function ResourcesPage() {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Resources</h1>
        <p className="text-gray-400 text-sm">All learning resources in one place</p>
      </div>

      {/* Video Courses */}
      <section>
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <BookOpen size={18} className="text-aws-orange" />
          Primary Video Courses
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {videoCourses.map((course, i) => (
            <div key={i} className="p-4 rounded-xl bg-aws-dark/30 border border-gray-700/50">
              <div className="flex items-start gap-2 mb-2">
                {course.recommended && (
                  <span className="text-xs bg-aws-orange/20 text-aws-orange px-2 py-0.5 rounded-full font-medium flex-shrink-0">
                    Recommended
                  </span>
                )}
              </div>
              <h3 className="text-sm font-semibold text-white mb-1">{course.name}</h3>
              <p className="text-xs text-gray-400">{course.instructor} — {course.platform}</p>
              <p className="text-xs text-gray-500 mt-1">{course.duration}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GitHub Repos */}
      <section>
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <GitFork size={18} className="text-aws-orange" />
          GitHub Repositories
        </h2>
        <div className="space-y-2">
          {githubRepos.map((repo, i) => (
            <a
              key={i}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 p-4 rounded-lg bg-aws-dark/30 border border-gray-700/50 hover:border-aws-orange/30 transition-colors group"
            >
              <GitFork size={16} className="text-gray-500 mt-0.5 flex-shrink-0 group-hover:text-aws-orange" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-white group-hover:text-aws-orange transition-colors">
                    {repo.name}
                  </span>
                  <ExternalLink size={11} className="text-gray-500" />
                </div>
                <p className="text-xs text-gray-400 mt-0.5">{repo.description}</p>
              </div>
              <span className="text-xs text-gray-500 bg-gray-700/30 px-2 py-0.5 rounded flex-shrink-0">
                {repo.category}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* YouTube */}
      <section>
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Video size={18} className="text-aws-orange" />
          YouTube Channels
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {youtubeChannels.map((ch, i) => (
            <div key={i} className="p-4 rounded-lg bg-aws-dark/30 border border-gray-700/50">
              <h3 className="text-sm font-semibold text-white mb-1">{ch.name}</h3>
              <p className="text-xs text-gray-400">{ch.focus}</p>
              <span className="inline-block mt-2 text-xs text-gray-500 bg-gray-700/30 px-2 py-0.5 rounded">
                {ch.category}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Practice Exams */}
      <section>
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <FileText size={18} className="text-aws-orange" />
          Practice Exams
        </h2>
        <div className="overflow-x-auto rounded-lg border border-gray-700/50">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-aws-dark/60">
                <th className="px-4 py-3 text-left text-aws-orange font-semibold">Resource</th>
                <th className="px-4 py-3 text-left text-aws-orange font-semibold">Questions</th>
                <th className="px-4 py-3 text-left text-aws-orange font-semibold">Cost</th>
                <th className="px-4 py-3 text-left text-aws-orange font-semibold">Link</th>
              </tr>
            </thead>
            <tbody>
              {practiceExams.map((exam, i) => (
                <tr key={i} className="border-t border-gray-700/50 hover:bg-aws-dark/20">
                  <td className="px-4 py-3 text-white">{exam.name}</td>
                  <td className="px-4 py-3 text-gray-300">{exam.questions}</td>
                  <td className="px-4 py-3 text-gray-300">{exam.cost}</td>
                  <td className="px-4 py-3">
                    <a
                      href={exam.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-aws-orange hover:underline text-xs flex items-center gap-1"
                    >
                      Visit <ExternalLink size={10} />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Study Guides */}
      <section>
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <BookOpen size={18} className="text-aws-orange" />
          Study Guides & Blog Posts
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {studyGuides.map((guide, i) => (
            <a
              key={i}
              href={guide.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-lg bg-aws-dark/30 border border-gray-700/50 hover:border-aws-orange/30 transition-colors group"
            >
              <FileText size={16} className="text-gray-500 group-hover:text-aws-orange flex-shrink-0" />
              <span className="text-sm text-gray-200 group-hover:text-aws-orange transition-colors">
                {guide.name}
              </span>
              <ExternalLink size={12} className="text-gray-500 ml-auto flex-shrink-0" />
            </a>
          ))}
        </div>
      </section>

      {/* Official Links */}
      <section>
        <h2 className="text-lg font-semibold text-white mb-4">Official AWS Links</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { name: 'AIP-C01 Exam Guide', url: 'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html' },
            { name: 'AWS Skill Builder', url: 'https://skillbuilder.aws/' },
            { name: 'Amazon Bedrock User Guide', url: 'https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html' },
            { name: 'Bedrock API Reference', url: 'https://docs.aws.amazon.com/bedrock/latest/APIReference/welcome.html' },
            { name: 'AWS Certification Portal', url: 'https://www.aws.training/certification' },
            { name: 'Well-Architected GenAI Lens', url: 'https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/' },
          ].map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-3 rounded-lg bg-aws-dark/30 border border-gray-700/50 hover:border-aws-orange/30 text-sm text-gray-200 hover:text-aws-orange transition-colors"
            >
              <ExternalLink size={14} className="flex-shrink-0" />
              {link.name}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
