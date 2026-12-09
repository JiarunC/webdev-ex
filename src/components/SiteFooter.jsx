import { footerDepartments, footerResources } from '../data/siteData'
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  TwitterXIcon,
  YouTubeIcon,
} from './Icons'
import './SiteFooter.css'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-primary">
        <div className="site-footer-contact">
          <h4>Contact Us</h4>
          <address>
            <a href="https://washu.edu/">Washington University in St. Louis</a>
            <br />
            <a href="https://engineering.washu.edu/">
              McKelvey School of Engineering
            </a>
            <br />
            <a href="https://cse.washu.edu/">Computer Science &amp; Engineering</a>
            <br />
            MSC: 1045-213-1010J
            <br />
            1 Brookings Drive
            <br />
            St. Louis, MO 63130-4899
            <br />
            Undergrad info: <a href="tel:314-935-6160">314-935-6160</a>
            <br />
            Grad info: <a href="tel:314-935-6132">314-935-6132</a>
            <br />
            <a href="https://engineering.washu.edu/about/contact-us.html">
              Contact Us
            </a>
          </address>

          <div className="site-footer-social">
            <a
              href="https://www.facebook.com/washuengineering"
              rel="noopener noreferrer"
              target="_blank"
            >
              <FacebookIcon />
              <span className="sr-only">Facebook</span>
            </a>
            <a
              href="https://x.com/WashUengineers"
              rel="noopener noreferrer"
              target="_blank"
            >
              <TwitterXIcon />
              <span className="sr-only">Twitter</span>
            </a>
            <a
              href="https://www.linkedin.com/school/washu-engineering"
              rel="noopener noreferrer"
              target="_blank"
            >
              <LinkedInIcon />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a
              href="https://www.instagram.com/washuengineers"
              rel="noopener noreferrer"
              target="_blank"
            >
              <InstagramIcon />
              <span className="sr-only">Instagram</span>
            </a>
            <a
              href="https://www.youtube.com/WashUEngineering"
              rel="noopener noreferrer"
              target="_blank"
            >
              <YouTubeIcon />
              <span className="sr-only">YouTube</span>
            </a>
          </div>
        </div>

        <nav aria-labelledby="footerDepartmentLinks" className="department-menu">
          <h4 id="footerDepartmentLinks">Engineering Departments</h4>
          <ul>
            {footerDepartments.map((dept) => (
              <li key={dept.label}>
                <a href={dept.href}>{dept.label}</a>
                {dept.suffix ? <span>{dept.suffix}</span> : null}
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footerResources" className="column quicklinks-menu">
          <h4 id="footerResources">Resources</h4>
          <ul>
            {footerResources.map((res) => (
              <li key={res.label}>
                <a href={res.href}>{res.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="site-footer-bottom">
        <p className="site-footer-copyright">
          &copy;2026 Washington University in St. Louis.{' '}
          <a href="https://washu.edu/about-washu/university-policies/">Policies</a>
        </p>
      </div>
    </footer>
  )
}
