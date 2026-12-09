import { useEffect, useState } from 'react'
import {
  currentStudentLinks,
  pageNavigationTree,
  prospectiveStudentTree,
} from '../data/siteData'
import { ChevronIcon } from './Icons'
import './ProgramSidebar.css'

const ACCORDION_IDS = [
  'OnThisPage',
  'ResourcesforProspectiveStudents',
  'ResourcesforCurrentStudents',
  'ContactUs',
]

function PageNavNode({
  node,
  activeAnchor,
  expandedNodes,
  onToggleNode,
  onSelectAnchor,
}) {
  const hasChildren = Boolean(node.children?.length)
  const isExpanded = hasChildren ? expandedNodes[node.id] !== false : false
  const isActive = activeAnchor === node.href

  return (
    <li className="tree-node">
      <div className="tree-node__row">
        <a
          href={node.href}
          className={`tree-node__link ${isActive ? 'is-active' : ''}`}
          onClick={() => onSelectAnchor(node.href)}
        >
          {node.label}
        </a>
        {hasChildren && (
          <button
            type="button"
            className={`tree-branch-toggle ${isExpanded ? 'is-open' : ''}`}
            aria-label={`Toggle ${node.label} subheadings`}
            aria-expanded={isExpanded}
            onClick={() => onToggleNode(node.id)}
          >
            <ChevronIcon className="tree-chevron" />
          </button>
        )}
      </div>

      {hasChildren && isExpanded && (
        <ul className="tree-children">
          {node.children.map((child) => (
            <PageNavNode
              key={child.href}
              node={child}
              activeAnchor={activeAnchor}
              expandedNodes={expandedNodes}
              onToggleNode={onToggleNode}
              onSelectAnchor={onSelectAnchor}
            />
          ))}
        </ul>
      )}
    </li>
  )
}

export default function ProgramSidebar({ activeAnchor, onSelectAnchor }) {
  const [openAccordions, setOpenAccordions] = useState(() => {
    const currentHash = window.location.hash.replace('#', '')
    return {
      OnThisPage: true,
      ResourcesforProspectiveStudents:
        currentHash === 'ResourcesforProspectiveStudents',
      ResourcesforCurrentStudents: currentHash === 'ResourcesforCurrentStudents',
      ContactUs: currentHash === 'ContactUs',
    }
  })

  const [expandedNavNodes, setExpandedNavNodes] = useState({
    'nav-general-requirements': true,
    'nav-5000-coursework': true,
    'nav-masters-capstone': true,
    'nav-progress-report': true,
  })

  const [expandedProspectiveBranches, setExpandedProspectiveBranches] = useState(
    () => {
      const initial = {}
      prospectiveStudentTree.forEach((branch) => {
        initial[branch.id] = branch.defaultOpen
      })
      return initial
    }
  )

  useEffect(() => {
    function syncWithHash() {
      const rawHash = window.location.hash
      const hashId = rawHash.replace('#', '')
      if (ACCORDION_IDS.includes(hashId)) {
        setOpenAccordions((prev) => ({
          ...prev,
          [hashId]: true,
        }))
      } else if (rawHash && onSelectAnchor) {
        onSelectAnchor(rawHash)
      }
    }

    window.addEventListener('hashchange', syncWithHash)
    return () => {
      window.removeEventListener('hashchange', syncWithHash)
    }
  }, [onSelectAnchor])

  function handleSummaryClick(event, id) {
    event.preventDefault()
    setOpenAccordions((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  function toggleNavNode(nodeId) {
    setExpandedNavNodes((prev) => ({
      ...prev,
      [nodeId]: prev[nodeId] === false,
    }))
  }

  function toggleProspectiveBranch(branchId) {
    setExpandedProspectiveBranches((prev) => ({
      ...prev,
      [branchId]: !prev[branchId],
    }))
  }

  return (
    <aside
      className="sidebar multipurpose__sidebar"
      aria-label="Program navigation and resources"
    >
      <div className="col sidebar-module sidebar-accordions">
        {/* 1. Desktop Collapsible Page Heading Navigation Tree (floats via MobilePageNav on < 980px) */}
        <details
          className="accordion gray accordion--nav sidebar-desktop-nav diff-highlight"
          id="OnThisPage"
          open={openAccordions.OnThisPage}
        >
          <summary onClick={(event) => handleSummaryClick(event, 'OnThisPage')}>
            <span>On This Page</span>
            <ChevronIcon className="accordion-chevron" />
          </summary>
          <nav
            aria-label="Page section navigation"
            className="accordion__content sidebar-tree-nav"
          >
            <ul className="tree-root">
              {pageNavigationTree.map((node) => (
                <PageNavNode
                  key={node.href}
                  node={node}
                  activeAnchor={activeAnchor}
                  expandedNodes={expandedNavNodes}
                  onToggleNode={toggleNavNode}
                  onSelectAnchor={onSelectAnchor}
                />
              ))}
            </ul>
          </nav>
        </details>

        {/* 2. Collapsible Resources for Prospective Students (Added & Moved Tree) */}
        <details
          className="accordion gray diff-highlight"
          id="ResourcesforProspectiveStudents"
          open={openAccordions.ResourcesforProspectiveStudents}
        >
          <summary
            onClick={(event) =>
              handleSummaryClick(event, 'ResourcesforProspectiveStudents')
            }
          >
            <span>Resources for Prospective Students</span>
            <ChevronIcon className="accordion-chevron" />
          </summary>
          <div className="accordion__content sidebar-tree-nav">
            <ul className="tree-root prospective-tree">
              {prospectiveStudentTree.map((branch) => {
                const isBranchOpen = Boolean(expandedProspectiveBranches[branch.id])
                return (
                  <li key={branch.id} className="tree-group">
                    <button
                      type="button"
                      className="tree-group__toggle"
                      aria-expanded={isBranchOpen}
                      onClick={() => toggleProspectiveBranch(branch.id)}
                    >
                      <span>{branch.label}</span>
                      <ChevronIcon
                        className={`tree-chevron ${
                          isBranchOpen ? 'is-rotated' : ''
                        }`}
                      />
                    </button>

                    {isBranchOpen && (
                      <ul className="tree-children">
                        {branch.links.map((link) => (
                          <li key={link.label} className="tree-node">
                            <a
                              className="tree-node__link"
                              href={link.href}
                              rel={link.external ? 'noopener noreferrer' : undefined}
                              target={link.external ? '_blank' : undefined}
                            >
                              {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </details>

        {/* 3. Collapsible Resources for Current Students (Individual added/moved links marked) */}
        <details
          className="accordion gray"
          id="ResourcesforCurrentStudents"
          open={openAccordions.ResourcesforCurrentStudents}
        >
          <summary
            onClick={(event) =>
              handleSummaryClick(event, 'ResourcesforCurrentStudents')
            }
          >
            <span>Resources for Current Students</span>
            <ChevronIcon className="accordion-chevron" />
          </summary>
          <div className="accordion__content wysiwyg">
            <ul className="sidebar-resource-list">
              {currentStudentLinks.map((link) => (
                <li
                  key={link.label}
                  className={link.diff ? 'diff-highlight' : undefined}
                >
                  <a
                    href={link.href}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    target={link.external ? '_blank' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </details>

        {/* 4. Collapsible Contact Us (Unchanged) */}
        <details
          className="accordion gray"
          id="ContactUs"
          open={openAccordions.ContactUs}
        >
          <summary onClick={(event) => handleSummaryClick(event, 'ContactUs')}>
            <span>Contact Us</span>
            <ChevronIcon className="accordion-chevron" />
          </summary>
          <div className="accordion__content wysiwyg">
            <p>
              <strong>
                <a href="mailto:shidalj@wustl.edu">Jonathan Shidal</a>
              </strong>
              <br />
              <strong>Master&apos;s Program Director</strong>
              <br />
              <span>Lopata Hall, Room 204A</span>
            </p>
            <p>
              <strong>
                <a href="mailto:benos@wustl.edu">Cleopatra Benos</a>
              </strong>
              <br />
              <strong>Graduate Program Coordinator</strong>
              <br />
              <span>314-935-6132</span>
              <br />
              <span>McKelvey Hall, Room 1010</span>
            </p>
          </div>
        </details>
      </div>

      {/* 5. Application Deadlines Module (Unchanged) */}
      <div className="col sidebar-module sidebar-deadlines">
        <div className="wysiwyg">
          <p className="module__title module__title--dots">Application deadlines</p>
          <p className="deadlines-copy">
            Fall entry: March 1
            <br />
            Spring entry: October 1
          </p>
        </div>
      </div>
    </aside>
  )
}
