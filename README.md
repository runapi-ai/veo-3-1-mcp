# @runapi.ai/veo-3-1-mcp

RunAPI MCP server for the **Veo 3.1** model line. Create tasks,
poll their status, and check pricing through a single RunAPI API key.

## Tools

- `extend_video` — create a Veo 3.1 task (extend video) and (optionally) poll until it reaches a terminal status. Returns the task id, status, output URLs, and a price snapshot. Models: `veo-3.1`, `veo-3.1-fast`.
- `text_to_video` — create a Veo 3.1 task (text to video) and (optionally) poll until it reaches a terminal status. Returns the task id, status, output URLs, and a price snapshot. Models: `veo-3.1`, `veo-3.1-fast`.
- `upscale_video` — create a Veo 3.1 task (upscale video) and (optionally) poll until it reaches a terminal status. Returns the task id, status, output URLs, and a price snapshot. Models: `veo-3.1`, `veo-3.1-fast`.
- `get_task` — fetch the current status and latest payload for a task.
- `check_pricing` — look up pricing for a model in this line.

## Configuration

Set a RunAPI API key via the `RUNAPI_API_KEY` environment variable, or write
it to `~/.config/runapi/config.json`:

```bash
mkdir -p ~/.config/runapi
echo '{"api_key":"YOUR_KEY"}' > ~/.config/runapi/config.json
```

Get an API key at https://runapi.ai. Pricing is listed at
https://runapi.ai/pricing.

## Usage

Run the server over stdio:

```bash
npx -y @runapi.ai/veo-3-1-mcp
```

Add it to an MCP client (see `examples/` for per-client configs):

```json
{
  "mcpServers": {
    "veo-3-1": {
      "command": "npx",
      "args": ["-y", "@runapi.ai/veo-3-1-mcp"],
      "env": { "RUNAPI_API_KEY": "${RUNAPI_API_KEY}" }
    }
  }
}
```

## License

Apache-2.0
