//! The visual-prompting skill, offered to hosts over MCP (extension
//! io.modelcontextprotocol/skills, SEP-2640). The files are compiled in: the
//! server reads nothing from the disk on a request, and the skill always
//! matches the app that serves it.

use rmcp::model::{
    Resource, ResourceContents, Skill, SkillFrontmatter, SkillResource, SkillResources,
};

/// The workflow the skill points to; also part of the server instructions.
pub const WORKFLOW: &str =
    include_str!("../../skills/tafel-visual-prompting/references/workflow.md");
const SKILL_MD: &str = include_str!("../../skills/tafel-visual-prompting/SKILL.md");

const NAME: &str = "tafel-visual-prompting";
const MIME_TYPE: &str = "text/markdown";

/// Every file of the skill, by its path inside the skill's folder.
const FILES: [(&str, &str); 2] = [("SKILL.md", SKILL_MD), ("references/workflow.md", WORKFLOW)];

fn uri_of(path: &str) -> String {
    format!("skill://{NAME}/{path}")
}

/// One `key: value` line of the frontmatter in SKILL.md.
fn frontmatter_field(key: &str) -> &'static str {
    SKILL_MD
        .lines()
        .skip(1)
        .take_while(|line| *line != "---")
        .find_map(|line| line.strip_prefix(key)?.strip_prefix(':'))
        .map(str::trim)
        .expect("SKILL.md is compiled in and has a name and a description")
}

pub fn skill() -> Skill {
    let files = FILES
        .iter()
        .map(|(path, text)| SkillResource::from_bytes(uri_of(path), text.as_bytes()))
        .collect();
    Skill::new(
        uri_of("SKILL.md"),
        SkillFrontmatter::new(frontmatter_field("name"), frontmatter_field("description")),
        SkillResources::Files(files),
    )
}

/// The skill's entry in `resources/list`.
pub fn resource() -> Resource {
    let mut resource = Resource::new(uri_of("SKILL.md"), NAME)
        .with_title("Tafel visual prompting")
        .with_description(frontmatter_field("description"));
    resource.mime_type = Some(MIME_TYPE.to_string());
    resource
}

/// The file at `uri`, or `None` when it is not one of the skill's files.
pub fn read(uri: &str) -> Option<ResourceContents> {
    FILES
        .iter()
        .find(|(path, _)| uri_of(path) == uri)
        .map(|(_, text)| ResourceContents::text(*text, uri).with_mime_type(MIME_TYPE))
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::collections::BTreeSet;
    use std::path::Path;

    fn files_below(dir: &Path, root: &Path) -> BTreeSet<String> {
        std::fs::read_dir(dir)
            .unwrap()
            .map(|entry| entry.unwrap().path())
            .filter(|path| !path.file_name().unwrap().to_string_lossy().starts_with('.'))
            .flat_map(|path| {
                if path.is_dir() {
                    return files_below(&path, root);
                }
                let inside = path.strip_prefix(root).unwrap().to_string_lossy();
                BTreeSet::from([inside.replace('\\', "/")])
            })
            .collect()
    }

    // spec: 2026-12-22-serve-skill#3
    #[test]
    fn every_file_in_the_folder_is_served() {
        let root = Path::new(env!("CARGO_MANIFEST_DIR")).join("../skills/tafel-visual-prompting");
        let served = FILES.iter().map(|(path, _)| path.to_string()).collect();
        assert_eq!(files_below(&root, &root), served);
    }

    // spec: 2026-12-22-serve-skill#4
    #[test]
    fn every_link_in_skill_md_is_served() {
        let links: Vec<&str> = SKILL_MD
            .split("](")
            .skip(1)
            .filter_map(|rest| rest.split(')').next())
            .collect();
        assert_eq!(links, ["references/workflow.md"]);
        for link in links {
            assert!(read(&uri_of(link)).is_some(), "{link} is not served");
        }
    }

    // spec: 2026-12-22-serve-skill#5
    #[test]
    fn an_unknown_file_is_not_served() {
        assert!(read("skill://tafel-visual-prompting/../../README.md").is_none());
        assert!(read("skill://tafel-visual-prompting/skill.md").is_none());
        assert!(read("skill://other/SKILL.md").is_none());
        assert!(read("SKILL.md").is_none());
    }
}
