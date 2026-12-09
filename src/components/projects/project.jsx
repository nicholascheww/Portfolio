import React from "react";
import { Link } from "react-router-dom";

import "./styles/project.css";

const Project = ({ logo, title, description, linkText, link }) => (
	<Link to={link} className="pr">
		<div className="pr-logo">
			<img src={logo} alt="" />
		</div>
		<div className="pr-head">
			<h2 className="pr-title">{title}</h2>
			<span className="pr-link">{linkText || "View project"}</span>
		</div>
		<p className="pr-description">{description}</p>
	</Link>
);

export default Project;