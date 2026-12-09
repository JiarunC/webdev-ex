import { useState } from 'react'
import { breadthCourseExamples } from '../data/siteData'
import { ChevronIcon } from './Icons'
import './ProgramContent.css'

function BreadthExampleList({ courses, activeCourseId, onToggleCourse }) {
  return (
    <ul className="breadth-examples diff-highlight">
      {courses.map((course) => {
        const isOpen = activeCourseId === course.id
        const descId = `desc-${course.id}`
        return (
          <li
            key={course.id}
            className={`breadth-course-item ${isOpen ? 'is-open' : ''}`}
          >
            <button
              type="button"
              className="breadth-course-toggle"
              aria-expanded={isOpen}
              aria-controls={descId}
              onClick={() => onToggleCourse(course.id)}
            >
              <span className="breadth-course-label">
                <strong className="breadth-course-number">{course.number}</strong>
                {' - '}
                <span>{course.name}</span>
              </span>
              <ChevronIcon className="breadth-course-chevron" />
            </button>
            {isOpen && (
              <div id={descId} className="breadth-course-desc">
                <p>{course.description}</p>
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export default function ProgramContent() {
  const [activeCourseId, setActiveCourseId] = useState(null)

  function handleToggleCourse(courseId) {
    setActiveCourseId((prev) => (prev === courseId ? null : courseId))
  }
  return (
    <div className="multipurpose__main">
      <div className="row cols1" id="row1">
        <div className="col">
          <div className="wysiwyg program-wysiwyg">
            <p className="program-intro-prereq">
              All students pursuing a Master of Science in Computer Science must have
              previously completed (as documented by their undergraduate transcript),
              successfully tested out of or complete at the start of their program both
              CSE 1301 Introduction to Computer Science and CSE 2407 Data Structures and
              Algorithms (or equivalent courses offered at other institutions).
            </p>

            <h4 id="general-degree-requirements">General Degree Requirements</h4>

            <h5 id="cse-5000-coursework" className="diff-highlight">
              5000-Level CSE Coursework
            </h5>
            <p>
              18 of the 30 units must be CSE courses at the 5000-level or above, split
              between the following two sections:
            </p>

            <div className="subsection-group">
              <h6 id="breadth-coursework">Breadth Coursework Section</h6>
              <p>
                9 of those 18 units must be one of each type of breadth course, which
                include:
              </p>
              <ul>
                <li>
                  one 5000-level Theoretical Computer Science (T) course
                  <BreadthExampleList
                    courses={breadthCourseExamples.theory}
                    activeCourseId={activeCourseId}
                    onToggleCourse={handleToggleCourse}
                  />
                </li>
                <li>
                  one 5000-level Software Systems (S) course
                  <BreadthExampleList
                    courses={breadthCourseExamples.systems}
                    activeCourseId={activeCourseId}
                    onToggleCourse={handleToggleCourse}
                  />
                </li>
                <li>
                  one 5000-level Machine (M) course or one 5000-level Applications (A)
                  course
                  <BreadthExampleList
                    courses={breadthCourseExamples.machineOrApplications}
                    activeCourseId={activeCourseId}
                    onToggleCourse={handleToggleCourse}
                  />
                </li>
                <li>
                  <strong>
                    Students may find a full list of T, S, M, and A courses on the CSE
                    department&apos;s web page titled:
                  </strong>{' '}
                  <a href="https://cse.washu.edu/academics/graduate/current-students/Resources-for-Current-Masters-Students.html">
                    Resources for Current Master&apos;s Students
                  </a>
                  .
                </li>
              </ul>

              <h6 id="departmental-coursework">Departmental Coursework Section</h6>
              <p>
                9 of those 18 units can be CSE 5000-level courses of any type (T, S, M,
                A).
              </p>
            </div>

            <h5 id="electives-section" className="diff-highlight">
              Electives Section
            </h5>
            <p>
              12 of the 30 units will be the Electives Section; these courses must be CSE
              4000-level or CSE 5000-level courses (unless the student has received
              approval from the department to allow an out-of-department course to count
              toward their degree).
            </p>

            <h5 id="out-of-department-courses" className="diff-highlight">
              Requesting Out of Department Courses
            </h5>
            <p>
              Students may count up to 6 units of course work taken outside the CSE
              department toward their degree. In order for out-of-department courses to
              count toward a student&apos;s degree, they must request the course be
              reviewed and approved by the department, by contacting the Graduate
              Coordinator. The department will review the courses to ensure that they
              offer suitably technical graduate-level content. No more than 6
              out-of-department units may be counted except in extraordinary
              circumstances, and no more than 12 units may be counted in any case. Once
              approved by the department, the out-of-department courses can only count
              toward the Electives Section of the degree.
            </p>

            <h5 id="credit-and-grading-policies" className="diff-highlight">
              Credit Restrictions and Grading Policies
            </h5>
            <ul>
              <li>
                None of the 30 units may be taken as independent study, i.e., CSE 4000
                (CSE 400) or CSE 5999 (CSE 500).
              </li>
              <li>
                Courses with an &quot;N&quot; designation do not count toward the
                master&apos;s degree.
              </li>
              <li>
                For students pursuing the coursework-only option: All 30 units required
                for the degree must be taken for a grade (i.e., not Pass/No Pass), and the
                grade received in each course must be C&ndash; or better.
              </li>
              <li>
                For students pursuing a three-credit one-semester project: Three units of
                CSE 7998 will be graded as Pass/No Pass. The remaining 27 units must be
                taken for a grade (i.e., not Pass/No Pass), and the grade received in each
                course must be C&ndash; or better.
              </li>
              <li>
                For students pursuing a two-semester project or a thesis: Six units of
                CSE 7998 will be graded as Pass/No Pass. The remaining 24 units must be
                taken for a grade (i.e., not Pass/No Pass), and the grade received in each
                course must be C&ndash; or better.
              </li>
              <li>
                Per School of Engineering guidelines, students must maintain a grade-point
                average of at least 2.70.
              </li>
            </ul>

            <h4 id="course-option">Course Option</h4>
            <p>
              The Department of Computer Science &amp; Engineering&apos;s course option
              requires 30 units of graduate credit. Students must follow the general
              degree requirements listed above and complete the breadth requirements.
            </p>

            <h4 id="masters-capstone">
              Thesis / Project Option: Master&apos;s Capstone
            </h4>
            <p>
              Beginning in Fall 2025, students seeking to take the project or thesis
              option in our degree programs will register for CSE 7998 (Master&apos;s
              capstone). CSE 7998 does not count towards the student&apos;s 30 required
              units of coursework to complete the degree until the student has
              successfully defended the project or thesis.
            </p>

            <h5 id="capstone-defense-options" className="diff-highlight">
              Project and Thesis Defense Options
            </h5>

            <ul>
              <li>
                Upon successful defense of a 3-unit master&apos;s project, 3 units of CSE
                7998 will count towards the student&apos;s degree as a 5000-level CSE
                departmental course. These units may be used to satisfy a 5000-level
                breadth requirement if the work is deemed to match that requirement.
              </li>
              <li>
                Upon successful defense of a 6-unit master&apos;s project, 6 units of CSE
                7998 will count towards the student&apos;s degree. 3 of these units may be
                used to satisfy a 5000-level breadth requirement if the work is deemed to
                match that requirement. The remaining units will satisfy a 5000-level CSE
                departmental course.
              </li>
              <li>
                Upon successful defense of a master&apos;s thesis, 6 units of CSE 7998
                will count towards the student&apos;s coursework at the CSE 5000-level.
                Additionally, breadth requirements will be waived for the student.
                (Meaning that the 18 units of CSE 5000-level courses required for their
                degree would be allowed to be of any type&mdash;T, S, M, and/or
                A&mdash;rather than needing one of each type of breadth course.)
              </li>
            </ul>

            <p>
              A student who successfully defends one of the three options listed above
              will have a notation added to their transcript to clearly indicate exactly
              which option (3-unit master&apos;s project, 6-unit master&apos;s project,
              master&apos;s thesis) was completed. Each semester CSE 7998 will be graded
              with a letter grade. A grade of C&ndash; or above is required in the first
              semester of a 6-unit project or thesis to continue the work in the final
              semester. Students must also follow the general degree requirements listed{' '}
              <span className="diff-highlight">above</span>. Thesis students are exempt
              from the breadth requirements following
              the successful defense of their thesis. Students should refer to the
              department&apos;s{' '}
              <a href="https://cse.washu.edu/documents/CSE-Department-Masters-Program-Handbook.pdf">
                Master&apos;s Program Handbook
              </a>{' '}
              and the webpage{' '}
              <a href="https://cse.washu.edu/academics/graduate/current-students/Resources-for-Current-Masters-Students.html">
                Resources for Current Master&apos;s Students
              </a>{' '}
              for additional details and guidance regarding projects and theses.
            </p>

            <h5 id="progress-report">
              The Progress Report (Two-Semester Theses and Projects Only)
            </h5>
            <p>
              Near the end of the first semester of a two-semester thesis or project, the
              student will submit a written progress report to the committee. The progress
              report will be used by the committee to evaluate student progress and to
              provide an opportunity to give feedback to the student.
            </p>

            <div className="subsection-group">
              <h6 id="preparing-progress-report">
                Preparing and Submitting the Progress Report
              </h6>
              <p>The Progress Report should include:</p>
              <ul>
                <li>
                  A copy of the original scope and duration of the work to be performed
                  (this can be obtained from the original proposal form). Students can
                  contact the Graduate Coordinator to receive a copy of their original
                  proposal form.
                </li>
                <li>
                  A discussion of any major modifications or changes to the scope of the
                  work to be performed.
                </li>
                <li>
                  An overview of the work that has been completed during the first
                  semester of the thesis or project.
                </li>
                <li>
                  A discussion of the work yet to be completed and a timeline for
                  completion.
                </li>
              </ul>
              <p>
                The progress report should be submitted via email to all members of the
                committee at least one week prior to the last official day of classes for
                the given semester.
              </p>

              <h6 id="outcomes-progress-report">Outcomes of the Progress Report</h6>
              <p>
                Once submitted, the committee will confer privately to discuss the
                student&apos;s progress made during the first semester of the thesis or
                project. The committee will decide on one of three possible outcomes:
              </p>
              <ul>
                <li>
                  <em>Thesis or project should continue without concern</em>, indicating
                  the student is making consistent progress and is on track to
                  successfully complete the thesis or project on time.
                </li>
                <li>
                  <em>Thesis or project should continue with concern</em>, indicating the
                  student is making some progress, but is falling behind. Without change,
                  the student is not likely to successfully complete the thesis or
                  project.
                </li>
                <li>
                  <em>Thesis or project should not continue</em>, indicating the student
                  is not making sufficient progress and the project/thesis should be
                  terminated.
                </li>
              </ul>
              <p>
                The outcome determined by the committee will be communicated to the
                student by the department&apos;s Graduate Coordinator prior to the
                official end of the semester. If the outcome is that the thesis or project
                should not continue, the student will not be enrolled in the second
                semester&apos;s units.
              </p>
            </div>

            <div className="termination-section diff-highlight">
              <h5 id="termination-process">
                Process for Termination of a Project or Thesis
              </h5>
              <p>
                Please note, starting for Fall 2024 onward, master&apos;s project or
                thesis students will not be allowed to have an &quot;N&quot; grade
                submitted for a terminated project. Please contact the Graduate
                Coordinator as soon as possible regarding any questions for terminating a
                project or thesis. With that in mind, please review the following
                scenarios:
              </p>
              <ul>
                <li>
                  A one-semester project:
                  <ul>
                    <li>
                      Terminated before the add/drop deadline will have no effect on the
                      student&apos;s record.
                    </li>
                    <li>
                      Terminated after the add/drop deadline but before the Withdrawal
                      deadline would leave a &quot;W&quot; on the student&apos;s
                      transcript.
                    </li>
                    <li>
                      Terminated after the Withdrawal deadline could result in a failing
                      letter grade on the student&apos;s transcript.
                    </li>
                  </ul>
                </li>
                <li>
                  A two-semester project or thesis, during the first semester of the
                  project or thesis, would follow the same timeline as the scenarios
                  above.
                </li>
                <li>
                  A two-semester project or thesis, where the first semester has already
                  been completed:
                  <ul>
                    <li>
                      If the second semester of the project or thesis is terminated
                      before the add/drop deadline: the second semester credits of CSE
                      7998 would be dropped.
                    </li>
                    <li>
                      If the second semester is terminated after the add/drop deadline
                      but before the Withdrawal deadline: the second semester credits of
                      CSE 7998 would leave a &quot;W&quot; on the student&apos;s
                      transcript.
                    </li>
                    <li>
                      If the second semester is terminated after the Withdrawal deadline:
                      the termination could result in a failing letter grade on the
                      student&apos;s transcript.
                    </li>
                  </ul>
                </li>
                <li>
                  For each of the three scenarios listed above: the student, pending
                  advisor approval, would have the option to defend their first
                  semester&apos;s work as a 3-unit project. (Any CSE 7998 units completed
                  without a successful defense will not count towards the student&apos;s
                  degree requirements.)
                </li>
              </ul>
            </div>

            <section
              className="showcase-section diff-highlight"
              aria-labelledby="project-thesis-showcase"
            >
              <h4 id="project-thesis-showcase">
                Master&apos;s Project and Thesis Showcase
              </h4>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
                veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
                commodo consequat.
              </p>
              <ul className="showcase-list">
                <li>
                  <strong>Placeholder Project Alpha:</strong> Lorem ipsum dolor sit amet,
                  consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
                  et dolore magna aliqua.
                </li>
                <li>
                  <strong>Placeholder Project Beta:</strong> Ut enim ad minim veniam,
                  quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                  consequat.
                </li>
                <li>
                  <strong>Placeholder Thesis Gamma:</strong> Duis aute irure dolor in
                  reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                  pariatur.
                </li>
                <li>
                  <strong>Placeholder Thesis Delta:</strong> Excepteur sint occaecat
                  cupidatat non proident, sunt in culpa qui officia deserunt mollit anim
                  id est laborum.
                </li>
              </ul>
              <p className="showcase-note">
                Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam
                varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus
                magna felis sollicitudin mauris.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
