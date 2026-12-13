# Notion publishing contract
Notion is the editorial archive. Existing website content is the reviewed presentation layer. Do not export raw Notion pages or internal notes into this public repository.
## Sync rules
- Read the existing archive database; select Web掲載 checked rows only.
- Match existing records by stable identity, initially reviewed date and organizer. Never infer missing values or overwrite curated text from blank fields.
- New records require explicit public copy, assets and permanent slug before publication.
- Unchecked records require removal from listing, generated pages and sitemap at next publication.
- Only allowlisted public fields may be exported; do not export raw surveys, internal notes, private file URLs or participant identifiers.
- Preserve existing approved presentation and assets until discrepancies are reviewed. Verify quotation permission before expanding distribution.
- Generate static pages from the reviewed public dataset. Keep secrets server-side; never embed Notion credentials in browser code.
- Initial synchronization is assisted/manual review, not live API automation. No paid service or analytics required.
- Check diffs and generated pages before merging to main.
