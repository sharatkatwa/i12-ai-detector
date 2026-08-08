import spacy

print('loading spaCy model...')
nlp  = spacy.load('en_core_web_sm')

print('spaCy model loaded successfully!')


def get_doc(text: str):
    return nlp(text)