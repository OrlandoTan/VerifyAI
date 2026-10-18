"""L1 Model integration: one interface to every model (APIs and local). Not implemented yet.

Contract (proposed): image + prompt + model spec -> model output (raw text, parsed chart data,
tokens, cost, latency). Responses are cached by image hash, model and prompt version.
"""
