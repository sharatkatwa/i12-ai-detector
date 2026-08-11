
# def chunk_text(text: str, tokenizer, max_tokens=400, overlap=100):

#     encoded = tokenizer(
#         text,
#         add_special_tokens=False,
#         truncation=False
#     )

#     input_ids = encoded["input_ids"]

#     chunks = []

#     step = max_tokens - overlap

#     for start in range(0, len(input_ids), step):

#         chunk_ids = input_ids[start:start + max_tokens]

#         if not chunk_ids:
#             break

#         chunks.append(chunk_ids)

#         # Stop when we've reached the end
#         if start + max_tokens >= len(input_ids):
#             break

#     return chunks

def chunk_text(text: str, tokenizer, max_tokens=400, stride=100):

    encoded = tokenizer(
        text,
        max_length=max_tokens,
        truncation=True,
        stride=stride,
        return_overflowing_tokens=True,
        padding="max_length",
        return_tensors="pt"
    )

    return encoded