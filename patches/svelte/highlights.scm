
(comment) @comment

(attribute_directive) @attribute.function
(attribute_identifier) @attribute
(attribute_modifier) @attribute.special

(start_tag
    (
        (tag_name) @_tag_name
        (#match? @_tag_name "^[A-Z]")
    )
    (attribute
        (attribute_name
            (attribute_identifier) @tag.property
        )
    )
)

(self_closing_tag
    (
        (tag_name) @_tag_name
        (#match? @_tag_name "^[A-Z]")
    )
    (attribute
        (attribute_name
            (attribute_identifier) @tag.property
        )
    )
)

(
    (tag_name) @tag
    (#match? @tag "^[a-z]")
)

(
    (tag_name) @tag @tag.component.type.constructor
    (#match? @tag "^[A-Z]")
)

[
  "<"
  ">"
  "</"
  "/>"
] @tag.punctuation.bracket

[
  "{"
  "}"
] @punctuation.bracket

[
    "|"
] @punctuation.delimiter

[
  "@"
  "#"
  ":"
  "/"
] @tag.punctuation.special

"=" @operator

((block_start_tag
    tag: _ @keyword.control)
  (#eq? @keyword.control "if"))

((block_start_tag
    tag: _ @keyword)
  (#not-eq? @keyword "if"))

((block_tag
    tag: _ @keyword.control)
  (#any-of? @keyword.control "else" "else if"))

((block_tag
    tag: _ @keyword)
  (#not-any-of? @keyword "else" "else if"))

((block_end_tag
    tag: _ @keyword.control)
  (#eq? @keyword.control "if"))

((block_end_tag
    tag: _ @keyword)
  (#not-eq? @keyword "if"))

(expression_tag
    tag: _ @keyword
)

(quoted_attribute_value) @string

(each_start
    ("as") @tag.keyword
)

(snippet_name) @function.definition
