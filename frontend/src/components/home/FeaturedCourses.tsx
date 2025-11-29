import Link from 'next/link';
import { Clock, BarChart3 } from 'lucide-react';

const courses = [
  {
    title: 'Azure Architecture Fundamentals',
    difficulty: 'Beginner',
    duration: 240,
    description: 'Master the fundamentals of designing and implementing Azure cloud solutions',
    slug: 'azure-architecture-fundamentals',
  },
  {
    title: 'Advanced Kubernetes Operations',
    difficulty: 'Advanced',
    duration: 360,
    description: 'Deep dive into Kubernetes orchestration, security, and production operations',
    slug: 'advanced-kubernetes-operations',
  },
  {
    title: 'AI-Powered DevOps',
    difficulty: 'Intermediate',
    duration: 300,
    description: 'Integrate AI and machine learning into your DevOps pipelines',
    slug: 'ai-powered-devops',
  },
];

export function FeaturedCourses() {
  return (
    <section className="section-padding bg-dex-gray-900">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Professional <span className="gradient-text">Training</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Hands-on courses designed by industry experts to advance your technical skills
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <Link
              key={index}
              href={`/courses/${course.slug}`}
              className="glass-effect rounded-xl overflow-hidden card-hover group"
            >
              <div className="h-48 bg-gradient-to-br from-dex-cyan-900/40 to-dex-blue-600/40 flex items-center justify-center">
                <div className="text-6xl font-bold opacity-20">{index + 1}</div>
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    course.difficulty === 'Beginner' ? 'bg-green-400/10 text-green-400 border border-green-400/20' :
                    course.difficulty === 'Intermediate' ? 'bg-yellow-400/10 text-yellow-400 border border-yellow-400/20' :
                    'bg-red-400/10 text-red-400 border border-red-400/20'
                  }`}>
                    <BarChart3 size={12} className="inline mr-1" />
                    {course.difficulty}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-dex-cyan-400/10 text-dex-cyan-400 border border-dex-cyan-400/20">
                    <Clock size={12} className="inline mr-1" />
                    {Math.floor(course.duration / 60)}h {course.duration % 60}m
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:gradient-text transition-all">
                  {course.title}
                </h3>
                <p className="text-gray-400 text-sm">{course.description}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/courses" className="btn-primary">
            Browse All Courses
          </Link>
        </div>
      </div>
    </section>
  );
}
