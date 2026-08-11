import torch
from chunker import chunk_text


def predict_chunks(text, model, tokenizer):

    encoded = chunk_text(
        text,
        tokenizer,
        max_tokens=400,
        stride=100
    )

    predictions = []

    model.eval()

    input_ids = encoded["input_ids"]
    attention_mask = encoded["attention_mask"]

    for index in range(input_ids.shape[0]):

        chunk_input_ids = input_ids[index].unsqueeze(0)
        chunk_attention_mask = attention_mask[index].unsqueeze(0)

        with torch.no_grad():

            output = model(
                input_ids=chunk_input_ids,
                attention_mask=chunk_attention_mask
            )

        probabilities = torch.softmax(
            output.logits,
            dim=-1
        )[0]

        predicted_class = torch.argmax(probabilities).item()

        score = probabilities[predicted_class].item()

        label = model.config.id2label.get(
            predicted_class,
            f"LABEL_{predicted_class}"
        )

        token_count = int(
            chunk_attention_mask.sum().item()
        )

        predictions.append({
            "chunk": index + 1,
            "token_count": token_count,
            "label": label,
            "score": score
        })

    return predictions


# from chunker import chunk_text


# def predict_chunks(text, classifier, tokenizer):

#     chunks = chunk_text(text, tokenizer)

#     predictions = []

#     for index, chunk_ids in enumerate(chunks):

#         # Convert the token IDs back to text
#         chunk = tokenizer.decode(
#             chunk_ids,
#             skip_special_tokens=True
#         )

#         result = classifier(
#             chunk,
#             truncation=True,
#             max_length=512
#         )[0]

#         predictions.append({
#             "chunk": index + 1,
#             "token_count": len(chunk_ids),
#             "label": result["label"],
#             "score": result["score"]
#         })

#     return predictions