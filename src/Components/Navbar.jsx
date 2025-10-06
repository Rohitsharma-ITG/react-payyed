import React from "react";
import { NavLink } from "react-router-dom";
import { MdKeyboardArrowRight } from "react-icons/md";
import { RiArrowDownSLine } from "react-icons/ri";
import { HiMiniBars3 } from "react-icons/hi2";
import { useState } from "react";

const Navbar = () => {
  const [baropen, setbaropen] = useState(false);
  return (
    <>
    <div className="header-wrapper">
    <main>
        <header>
          
          <div className="header-left">
            <div className="main-logo">
              <NavLink>
                <img src="src/images/logo.png" alt="logo" />
              </NavLink>
            </div>
            <nav>
              <div className={(baropen)?"nav-bar change" : 'nav-bar'} onClick={() => setbaropen(!baropen)}>
                  <div class="bar1"></div>
                  <div class="bar2"></div>
                  <div class="bar3"></div>
              </div>
              <div className="media-nav" style={(baropen)?{padding:'10px'}:null}>
                <ul className={baropen ? "nav-wrap nav-open" : "nav-wrap"}>
                  <li className="main-navigation">
                    <NavLink>send</NavLink>
                  </li>
                  <li className="main-navigation">
                    <NavLink>Receive</NavLink>
                  </li>
                  <li className="main-navigation">
                    <NavLink>About Us</NavLink>
                  </li>
                  <li className="main-navigation">
                    <NavLink>Fees</NavLink>
                  </li>
                  <li className="main-navigation">
                    <NavLink>Help</NavLink>
                  </li>
                  <li className="main-navigation">
                    <NavLink>
                      Features <RiArrowDownSLine />
                    </NavLink>
                    <div className="submenus-wrapper">
                      <ul className="submenu">
                        <li className="submenu-navigation">
                          <NavLink>Headers</NavLink>
                          <MdKeyboardArrowRight />
                          <ul className="submenuchild">
                            <li>
                              <NavLink>Light Version (Default)</NavLink>
                            </li>
                            <li>
                              <NavLink>Dark Version</NavLink>
                            </li>
                            <li>
                              <NavLink>Primary Version</NavLink>
                            </li>
                            <li>
                              <NavLink>Transparent Version</NavLink>
                            </li>
                          </ul>
                        </li>
                        <li className="submenu-navigation">
                          <NavLink>Navigation DropDown</NavLink>
                          <MdKeyboardArrowRight />
                          <ul className="submenuchild">
                            <li>
                              <NavLink>Light Version (Default)</NavLink>
                            </li>
                            <li>
                              <NavLink>Dark Version</NavLink>
                            </li>
                            <li>
                              <NavLink>Primary Version</NavLink>
                            </li>
                            <li>
                              <NavLink>Transparent Version</NavLink>
                            </li>
                          </ul>
                        </li>
                        <li className="submenu-navigation">
                          <NavLink>Second Navigation</NavLink>
                          <MdKeyboardArrowRight />
                          <ul className="submenuchild">
                            <li>
                              <NavLink>Light Version (Default)</NavLink>
                            </li>
                            <li>
                              <NavLink>Dark Version</NavLink>
                            </li>
                            <li>
                              <NavLink>Primary Version</NavLink>
                            </li>
                            <li>
                              <NavLink>Transparent Version</NavLink>
                            </li>
                          </ul>
                        </li>
                        <li className="submenu-navigation">
                          <NavLink>Page Headers</NavLink>
                          <MdKeyboardArrowRight />
                          <ul className="submenuchild">
                            <li>
                              <NavLink>Light Version (Default)</NavLink>
                            </li>
                            <li>
                              <NavLink>Dark Version</NavLink>
                            </li>
                            <li>
                              <NavLink>Primary Version</NavLink>
                            </li>
                            <li>
                              <NavLink>Transparent Version</NavLink>
                            </li>
                          </ul>
                        </li>
                        <li className="submenu-navigation">
                          <NavLink>Footer</NavLink>
                          <MdKeyboardArrowRight />
                          <ul className="submenuchild">
                            <li>
                              <NavLink>Light Version (Default)</NavLink>
                            </li>
                            <li>
                              <NavLink>Dark Version</NavLink>
                            </li>
                            <li>
                              <NavLink>Primary Version</NavLink>
                            </li>
                            <li>
                              <NavLink>Transparent Version</NavLink>
                            </li>
                          </ul>
                        </li>
                        <li className="submenu-navigation">
                          <NavLink>Layout Boxed</NavLink>
                        </li>
                      </ul>
                    </div>
                  </li>
                  <li className="main-navigation">
                    <NavLink>pages</NavLink>
                  </li>
                </ul>
              </div>
            </nav>
          </div>

          <div className="right">
            <NavLink>login</NavLink>
            <button className="primary-btn">sign up</button>
          </div>
        </header>
      </main>
    </div>
    </>
  );
};

export default Navbar;
