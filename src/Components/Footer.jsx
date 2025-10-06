import React from "react";
import { NavLink } from "react-router-dom";
import { GrFacebookOption } from "react-icons/gr";
import { FaTwitter } from "react-icons/fa";
import { BiLogoGoogle } from "react-icons/bi";
import { FaYoutube } from "react-icons/fa";

function Footer() {
  return (
    <>
     <footer className="section-footer">
     <main>
        <div className="container">
          <div className="footer_main">
            <div className="col">
              <ul className="nav-item">
                <li>
                  <NavLink  to={"#"}>
                    About Us
                  </NavLink>
                </li>
                <li>
                  <NavLink to={"#"}>Support</NavLink>
                </li>
                <li>
                  <NavLink to={"#"}>Help </NavLink>
                </li>
                <li>
                  <NavLink to={"#"}>Careers </NavLink>
                </li>
                <li>
                  <NavLink to={"#"}>Affiliate </NavLink>
                </li>
                <li>
                  <NavLink to={"#"}>Fees </NavLink>
                </li>
              </ul>
            </div>
            <div className="col">
              <div className="soccial">
                <div className={"tooltip"}>
                  <a className="fb" href="#">
                    <GrFacebookOption />
                  </a>
                  <span className={"tooltiptext"}>Facebook</span>
                </div>
                <div className={"tooltip"}>
                  <a className="tw" href="#">
               
                    <FaTwitter />
                  </a>
                  <span className={"tooltiptext"}>Twitter</span>
                </div>
                <div className={"tooltip"}>
                  <a className="ggl" href="#">
                  
                    <BiLogoGoogle />
                  </a>
                  <span className={"tooltiptext"}>Google</span>
                </div>
                <div className={"tooltip"}>
                  <a className="yt" href="#">
                 
                    <FaYoutube />
                  </a>
                  <span className={"tooltiptext"}>Youtube</span>
                </div>
              </div>
            </div>
          </div>
            <div className="copyright">
              <div className="last_line">
                <div className="f-links">
                  <p className="center">
                    Copyright © 2022 <a className="lastLink" href="#">Payyed</a>. All Rights
                    Reserved.
                  </p>
                </div>
                <div >
                  <ul className="f-links">
                    <li className="nav-item">
                     
                      <a className="nav-link active" href="#">
                        Security
                      </a>
                    </li>
                    <li className="nav-item">
                   
                      <a className="nav-link" href="#">
                        Terms
                      </a>
                    </li>
                    <li className="nav-item">
                      
                      <a className="nav-link" href="#">
                        Privacy
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
     </main>
      </footer>
    </>
  );
}

export default Footer;
